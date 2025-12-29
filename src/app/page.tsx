'use client';

import { useState } from 'react';
import SecurityGate from '@/components/SecurityGate';
import AlienScene from '@/components/AlienScene';

export default function Home() {
  const [accessGranted, setAccessGranted] = useState(false);

 
  if (!accessGranted) {
    return <SecurityGate onUnlock={() => setAccessGranted(true)} />;
  }


  return (
    <main className="fixed inset-0 bg-black">
      <AlienScene />
    </main>
  );
}