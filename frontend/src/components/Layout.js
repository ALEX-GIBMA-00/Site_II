import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ApplicationModal from './ApplicationModal';
import { useState } from 'react';

export default function Layout() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onOpenModal={() => setIsModalOpen(true)} />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <ApplicationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}