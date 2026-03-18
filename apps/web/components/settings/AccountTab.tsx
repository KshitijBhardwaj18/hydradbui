'use client';

import { Building2, Mail, Pencil, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export function AccountTab() {
  const user = useAuth();

  return (
    <div className='flex flex-col gap-6'>
      {/* Account Details */}
      <div
        className='rounded-lg bg-[#222222] p-6 shadow-[0_1px_4px_0_rgba(12,12,13,0.05)]'
        style={{ border: '0.5px solid #5B5B5B' }}
      >
        <div className='mb-5 flex items-center justify-between'>
          <div className='flex flex-col gap-1'>
            <h2 className='text-lg font-semibold text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Account Details
            </h2>
            <p className='text-base text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Manage your personal account information
            </p>
          </div>
          <button
            className='flex items-center gap-2 rounded-lg bg-[#FF4400] px-4 py-2 text-base font-medium text-white transition-colors hover:bg-[#E63D00]'
            style={{ fontFamily: 'Satoshi, sans-serif' }}
          >
            <Pencil className='h-4 w-4' />
            Edit Info
          </button>
        </div>

        <div className='flex flex-col gap-4'>
          <InfoRow icon={<Building2 className='h-4 w-4 text-[#A7A7A7]' />} label='Company Name' value='HydraDB' />
          <InfoRow icon={<User className='h-4 w-4 text-[#A7A7A7]' />} label='User Name' value={user.name} />
          <InfoRow icon={<Mail className='h-4 w-4 text-[#A7A7A7]' />} label='Email Address' value={user.email} />
        </div>
      </div>

      {/* Change Password */}
      <div
        className='flex items-center justify-between rounded-lg bg-[#222222] p-6 shadow-[0_1px_4px_0_rgba(12,12,13,0.05)]'
        style={{ border: '0.5px solid #5B5B5B' }}
      >
        <div className='flex flex-col gap-1'>
          <h3 className='text-base font-semibold text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Change Password
          </h3>
          <p className='text-sm text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
            You have to enter current password, then set new one.
          </p>
        </div>
        <button
          className='rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/5'
          style={{ border: '0.67px solid #A7A7A7', fontFamily: 'Satoshi, sans-serif' }}
        >
          Change Password
        </button>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className='flex items-center gap-3'>
      <div className='flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#2A2A2A]'>{icon}</div>
      <div className='flex flex-col'>
        <span className='text-xs text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          {label}
        </span>
        <span className='text-sm font-medium text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          {value}
        </span>
      </div>
    </div>
  );
}
