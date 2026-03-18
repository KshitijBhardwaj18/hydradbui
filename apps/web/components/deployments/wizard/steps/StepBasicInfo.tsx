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
const hintClassName = 'text-xs text-[#A7A7A7]';

export function StepBasicInfo({ data, onChange }: Props) {
  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-lg font-semibold text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Basic Information
        </h2>
        <p className='text-sm text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Set up the fundamental details for your deployment
        </p>
      </div>

      <div
        className='flex flex-col gap-5 rounded-lg p-6 shadow-[0_1px_4px_0_rgba(12,12,13,0.05)]'
        style={{ backgroundColor: '#222222', border: '0.5px solid #5B5B5B' }}
      >
        <div className='flex flex-col gap-1.5'>
          <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Customer ID
          </label>
          <input
            type='text'
            value={data.customerId}
            onChange={(e) => onChange({ customerId: e.target.value })}
            placeholder='customer-22342'
            className={inputClassName}
            style={{ fontFamily: 'Satoshi, sans-serif' }}
          />
          <p className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Unique identifier for this customer deployment
          </p>
        </div>

        <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
          <div className='flex flex-col gap-1.5'>
            <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Environment
            </label>
            <select
              value={data.environment}
              onChange={(e) => onChange({ environment: e.target.value })}
              className={selectClassName}
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              <option value='production'>Production</option>
              <option value='staging'>Staging</option>
              <option value='development'>Development</option>
            </select>
            <p className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Choose the deployment environment type
            </p>
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Domain Name
            </label>
            <input
              type='text'
              value={data.domainName}
              onChange={(e) => onChange({ domainName: e.target.value })}
              placeholder='e.g. usecortex.opengig.work'
              className={inputClassName}
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            />
            <p className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Primary domain for accessing your deployment
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
