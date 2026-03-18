'use client';

import { Plus, Rocket } from 'lucide-react';
import Link from 'next/link';

const deploySteps = [
  { step: 1, text: 'Network infrastructure is created in your AWS account' },
  { step: 2, text: 'Kubernetes cluster is provisioned with your configuration' },
  { step: 3, text: 'All applications and services are installed and configured' },
  { step: 4, text: 'Your cluster is ready to use (typically takes 10-15 minutes)' },
];

export function EmptyDeployment() {
  return (
    <div className='flex flex-col gap-6'>
      {/* Empty state card */}
      <div className='rounded-lg bg-[#222222] p-8' style={{ border: '0.5px solid #5B5B5B' }}>
        <div className='flex flex-col items-center gap-4'>
          <div className='flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF4400]/10'>
            <Rocket className='h-8 w-8 text-[#FF4400]' />
          </div>
          <p className='text-xl text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
            There is not deployment yet, make a new deployment!
          </p>
          <Link
            href='/deployments/new'
            className='flex items-center gap-2 rounded-lg bg-[#FF4400] px-4 py-2.5 text-base font-medium text-white transition-colors hover:bg-[#E63D00]'
            style={{ fontFamily: 'Satoshi, sans-serif' }}
          >
            <Plus className='h-4 w-4' />
            New Deployment
          </Link>
        </div>
      </div>

      {/* What happens card */}
      <div className='rounded-lg bg-[#222222] p-6' style={{ border: '0.5px solid #5B5B5B' }}>
        <h3
          className='mb-4 text-2xl font-medium tracking-tight text-white'
          style={{ fontFamily: 'Satoshi, sans-serif' }}
        >
          What happens when you deploy?
        </h3>
        <div className='flex flex-col gap-6'>
          {deploySteps.map((item) => (
            <div key={item.step} className='flex items-start gap-3'>
              <div
                className='flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-medium text-white'
                style={{ background: 'rgba(113, 113, 122, 0.1)', fontFamily: 'Satoshi, sans-serif' }}
              >
                {item.step}
              </div>
              <p className='pt-0.5 text-base text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
