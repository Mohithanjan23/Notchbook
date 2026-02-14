import { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useAuth } from './AuthContext';
import { supabase } from '../lib/supabaseClient';

const ResumeContext = createContext();

const initialResumeState = {
    personalInfo: {
        fullName: '',
        email: '',
        phone: '',
        address: '',
        website: '',
        summary: '',
        photo: null // Base64 string
    },
    experience: [], // { id, company, role, startDate, endDate, current, description }
    education: [], // { id, school, degree, startDate, endDate, current }
    skills: [], // { id, name, level }
    projects: [], // { id, name, description, link }
    meta: {
        template: 'professional',
        primaryColor: '#0F172A', // Default to slate-900
    },
    coverLetter: {
        recipient: '',
        company: '',
        address: '',
        date: new Date().toISOString().split('T')[0],
        opening: '',
        body: '',
        closing: ''
    }
};

// eslint-disable-next-line react/prop-types
export const ResumeProvider = ({ children }) => {
    // Load from local storage if available
    const [resumeData, setResumeData] = useState(() => {
        const saved = localStorage.getItem('notchbook_resume');
        if (saved) {
            const parsed = JSON.parse(saved);
            // Merge parsed data with initial state to ensure new fields (like coverLetter and photo) exist
            return {
                ...initialResumeState,
                ...parsed,
                personalInfo: { ...initialResumeState.personalInfo, ...parsed.personalInfo },
                coverLetter: { ...initialResumeState.coverLetter, ...parsed.coverLetter }
            };
        }
        return initialResumeState;
    });

    const { user } = useAuth();

    // Fetch data from Supabase on login
    useEffect(() => {
        const fetchResume = async () => {
            if (!user || !supabase) return;

            const { data, error } = await supabase
                .from('resumes')
                .select('data')
                .eq('user_id', user.id)
                .single();

            if (data?.data) {
                setResumeData(prev => ({
                    ...initialResumeState,
                    ...data.data,
                    personalInfo: { ...initialResumeState.personalInfo, ...data.data.personalInfo },
                    coverLetter: { ...initialResumeState.coverLetter, ...data.data.coverLetter }
                }));
            }
        };

        fetchResume();
    }, [user]);

    // Save to local storage and Supabase on change
    useEffect(() => {
        localStorage.setItem('notchbook_resume', JSON.stringify(resumeData));

        const saveToSupabase = async () => {
            if (!user || !supabase) return;

            // Debounce or just save
            await supabase
                .from('resumes')
                .upsert({ user_id: user.id, data: resumeData }, { onConflict: 'user_id' });
        };

        if (user) {
            const timeoutId = setTimeout(saveToSupabase, 2000); // 2s debounce
            return () => clearTimeout(timeoutId);
        }
    }, [resumeData, user]);

    const updatePersonalInfo = (field, value) => {
        setResumeData(prev => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, [field]: value }
        }));
    };

    const updateCoverLetter = (field, value) => {
        setResumeData(prev => ({
            ...prev,
            coverLetter: { ...prev.coverLetter, [field]: value }
        }));
    };

    const addSectionItem = (section) => {
        const newItem = { id: uuidv4() };
        setResumeData(prev => ({
            ...prev,
            [section]: [...prev[section], newItem]
        }));
    };

    const addItemWithData = (section, initialData = {}) => {
        const newItem = { id: uuidv4(), ...initialData };
        setResumeData(prev => ({
            ...prev,
            [section]: [...prev[section], newItem]
        }));
    };

    const updateSectionItem = (section, id, field, value) => {
        setResumeData(prev => ({
            ...prev,
            [section]: prev[section].map(item =>
                item.id === id ? { ...item, [field]: value } : item
            )
        }));
    };

    const removeSectionItem = (section, id) => {
        setResumeData(prev => ({
            ...prev,
            [section]: prev[section].filter(item => item.id !== id)
        }));
    };

    const reorderSection = (section, newOrder) => {
        setResumeData(prev => ({
            ...prev,
            [section]: newOrder
        }));
    };

    const updateMeta = (field, value) => {
        setResumeData(prev => ({
            ...prev,
            meta: { ...prev.meta, [field]: value }
        }));
    }

    const [activeDoc, setActiveDoc] = useState('resume'); // 'resume' or 'coverLetter'

    return (
        <ResumeContext.Provider value={{
            resumeData,
            activeDoc,
            setActiveDoc,
            updatePersonalInfo,
            updateCoverLetter,
            addSectionItem,
            addItemWithData,
            updateSectionItem,
            removeSectionItem,
            reorderSection,
            updateMeta
        }}>
            {children}
        </ResumeContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useResume = () => useContext(ResumeContext);
