import Header from './components/Header';
import Editor from './features/builder/Editor';
import Preview from './features/preview/Preview';
import NotchPanel from './features/notch/NotchPanel';

function App() {
  return (
    <div className="flex flex-col h-screen bg-bg text-text-main font-sans">
      <Header />
      <main className="flex flex-1 overflow-hidden">
        <Editor />
        <Preview />
        <NotchPanel />
      </main>
    </div>
  );
}

export default App;
