'use client'

import Link from 'next/link';
import { useAppSelector } from './lib/hooks';


export default function Home() {
  
  const user = useAppSelector((state) => state.user);
  return (
    <div className={'items-center'}>
    
      {user && (
        <div style={{ marginTop: '1rem' }}>
          <h3>Welcome, {user.name}!</h3>
        </div>
      )}
    
      <div style={{ marginTop: '2rem' }}>
        <Link href={'/board'}>
        Your boards
        </Link>
      </div>
    </div>
  );
}
