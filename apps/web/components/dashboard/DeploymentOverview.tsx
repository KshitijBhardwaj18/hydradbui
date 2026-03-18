'use client';

import { Globe, MapPin, CheckCircle2, Calendar } from 'lucide-react';

interface DeploymentInfo {
  customerId: string;
  environment: string;
  status: string;
  awsRegion: string;
  domain?: string;
  kubernetesVersion?: string;
  deployedAt?: string;
}

interface DeploymentOverviewProps {
  deployment: DeploymentInfo;
}

export function DeploymentOverview({ deployment }: DeploymentOverviewProps) {
  const isLive = deployment.status === 'succeeded';

  return (
    <div
      className='rounded-lg bg-[#222222] p-6 shadow-[0_1px_4px_0_rgba(12,12,13,0.05)]'
      style={{ border: '0.5px solid #5B5B5B' }}
    >
      <div className='mb-5 flex items-center justify-between'>
        <div className='flex flex-col gap-1'>
          <div className='flex items-center gap-2'>
            {isLive && (
              <div className='flex items-center gap-1.5'>
                <span className='relative flex h-2 w-2'>
                  <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75' />
                  <span className='relative inline-flex h-2 w-2 rounded-full bg-emerald-500' />
                </span>
                <span className='text-xs font-medium text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
                  Live
                </span>
              </div>
            )}
          </div>
          <div className='flex items-center gap-2'>
            <span className='text-base font-semibold text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
              {deployment.customerId}
            </span>
            {deployment.deployedAt && (
              <span className='text-xs text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
                Deployed: {deployment.deployedAt}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className='grid grid-cols-2 gap-4 lg:grid-cols-4'>
        <InfoCard icon={<MapPin className='h-4 w-4 text-[#A7A7A7]' />} label='Region' value={deployment.awsRegion} />
        {deployment.domain && (
          <InfoCard icon={<Globe className='h-4 w-4 text-[#A7A7A7]' />} label='Domain' value={deployment.domain} />
        )}
        {deployment.kubernetesVersion && (
          <InfoCard
            icon={<Calendar className='h-4 w-4 text-[#A7A7A7]' />}
            label='Kubernetes Version'
            value={deployment.kubernetesVersion}
          />
        )}
        <InfoCard
          icon={<CheckCircle2 className='h-4 w-4 text-emerald-500' />}
          label='Status'
          value={
            <span
              className='rounded-md border border-[#007814] px-2 py-0.5 text-xs font-medium text-[#00CF23]'
              style={{ background: 'rgba(0, 120, 20, 0.1)' }}
            >
              Cluster deployed successfully
            </span>
          }
        />
      </div>
    </div>
  );
}

function InfoCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return (
    <div className='flex items-start gap-2'>
      <div className='flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#2A2A2A]'>{icon}</div>
      <div className='flex flex-col gap-0.5'>
        <span className='text-xs text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          {label}
        </span>
        {typeof value === 'string' ? (
          <span className='text-sm font-medium text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
            {value}
          </span>
        ) : (
          value
        )}
      </div>
    </div>
  );
}
