import { CustomCursor } from './components/gallery/CustomCursor';
import { FloatingGallery } from './components/gallery/FloatingGallery';

export function App() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#F8F9FA] text-[#0F0F0F] select-none">
      <CustomCursor />
      <FloatingGallery />
    </div>
  );
}

export default App;
