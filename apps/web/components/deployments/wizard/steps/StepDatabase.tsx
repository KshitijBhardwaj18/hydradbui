'use client';

import type { DeploymentFormData } from '../types';

interface Props {
  data: DeploymentFormData;
  onChange: (updates: Partial<DeploymentFormData>) => void;
}

const inputClassName =
  'h-10 w-full rounded-lg border-[0.7px] border-[#5B5B5B] bg-[#202020] px-3.5 py-2 text-base text-white placeholder:text-[#9A9A9A] focus:border-[#FF4400] focus:outline-none';
const selectClassName =
  'h-10 w-full rounded-lg border-[0.7px] border-[#5B5B5B] bg-[#202020] px-3.5 py-2 text-base text-white focus:border-[#FF4400] focus:outline-none';
const labelClassName = 'text-base font-medium text-white';

export function StepDatabase({ data, onChange }: Props) {
  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-lg font-semibold text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Database & Services
        </h2>
        <p className='text-sm text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Configure your database deployment
        </p>
      </div>

      <div
        className='flex flex-col gap-5 rounded-lg p-6 shadow-[0_1px_4px_0_rgba(12,12,13,0.05)]'
        style={{ backgroundColor: '#222222', border: '0.5px solid #5B5B5B' }}
      >
        <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
          <div className='flex flex-col gap-1.5'>
            <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Database Type
            </label>
            <select
              value={data.databaseType}
              onChange={(e) => onChange({ databaseType: e.target.value })}
              className={selectClassName}
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              <option value='postgresql'>PostgreSQL</option>
              <option value='mysql'>MySQL</option>
              <option value='mongodb'>MongoDB</option>
            </select>
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Deployment Mode
            </label>
            <select
              value={data.databaseDeploymentMode}
              onChange={(e) => onChange({ databaseDeploymentMode: e.target.value })}
              className={selectClassName}
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              <option value='in-cluster'>Deploy in your cluster</option>
              <option value='managed'>AWS Managed (RDS)</option>
            </select>
          </div>
        </div>

        <div className='flex flex-col gap-1.5'>
          <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Database Name
          </label>
          <input
            type='text'
            value={data.databaseName}
            onChange={(e) => onChange({ databaseName: e.target.value })}
            placeholder='my-database'
            className={inputClassName}
            style={{ fontFamily: 'Satoshi, sans-serif' }}
          />
        </div>
      </div>
    </div>
  );
}
