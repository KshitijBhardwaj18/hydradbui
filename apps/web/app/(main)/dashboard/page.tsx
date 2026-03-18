'use client';

import { EmptyDeployment } from '@/components/dashboard/EmptyDeployment';

export default function DashboardPage() {
  const hasDeployment = false;

  return (
    <div className='flex flex-col gap-6'>
      <div className='flex flex-col gap-1'>
        <h1 className='text-[32px] font-bold leading-[1.125] text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Deployment Overview
        </h1>
        <p className='text-base text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Monitor cluster health and access core services
        </p>
      </div>

      {hasDeployment ? <div>TODO: Active deployment</div> : <EmptyDeployment />}
    </div>
  );
}
