'use client';

import type { DeploymentFormData } from '../types';

const AZ_OPTIONS: Record<string, string[]> = {
  'us-east-1': ['us-east-1a', 'us-east-1b', 'us-east-1c'],
  'us-west-2': ['us-west-2a', 'us-west-2b', 'us-west-2c'],
  'eu-west-1': ['eu-west-1a', 'eu-west-1b', 'eu-west-1c'],
  'ap-south-1': ['ap-south-1a', 'ap-south-1b', 'ap-south-1c'],
};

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

export function StepCloudSetup({ data, onChange }: Props) {
  const azOptions = AZ_OPTIONS[data.awsRegion] ?? [];

  const toggleAz = (az: string) => {
    const current = data.availabilityZones;
    const updated = current.includes(az) ? current.filter((z) => z !== az) : [...current, az];
    onChange({ availabilityZones: updated });
  };

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-lg font-semibold text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Cloud Provider Setup
        </h2>
        <p className='text-sm text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Configure AWS credentials and region settings
        </p>
      </div>

      <div
        className='flex flex-col gap-5 rounded-lg p-6 shadow-[0_1px_4px_0_rgba(12,12,13,0.05)]'
        style={{ backgroundColor: '#222222', border: '0.5px solid #5B5B5B' }}
      >
        <div className='flex flex-col gap-1.5'>
          <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
            AWS Region
          </label>
          <select
            value={data.awsRegion}
            onChange={(e) => onChange({ awsRegion: e.target.value, availabilityZones: [] })}
            className={selectClassName}
            style={{ fontFamily: 'Satoshi, sans-serif' }}
          >
            <option value='us-east-1'>US East (N. Virginia)</option>
            <option value='us-west-2'>US West (Oregon)</option>
            <option value='eu-west-1'>EU West (Ireland)</option>
            <option value='ap-south-1'>Asia Pacific (Mumbai)</option>
          </select>
          <p className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Geographic location for your infrastructure
          </p>
        </div>

        <div className='flex flex-col gap-1.5'>
          <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Availability Zones
          </label>
          <p className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Select at least 2 zones for high availability
          </p>
          <div className='flex flex-wrap gap-4 pt-1'>
            {azOptions.map((az) => (
              <label
                key={az}
                htmlFor={az}
                className='flex cursor-pointer items-center gap-2 text-sm text-white'
                style={{ fontFamily: 'Satoshi, sans-serif' }}
              >
                <input
                  type='checkbox'
                  id={az}
                  checked={data.availabilityZones.includes(az)}
                  onChange={() => toggleAz(az)}
                  className='h-4 w-4 rounded border-[#5B5B5B] bg-[#202020] accent-[#FF4400] focus:ring-[#FF4400] focus:ring-offset-0'
                />
                {az}
              </label>
            ))}
          </div>
        </div>

        <div className='border-t border-[#5B5B5B] pt-5'>
          <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
            <div className='flex flex-col gap-1.5'>
              <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
                Role ARN
              </label>
              <input
                type='text'
                value={data.roleArn}
                onChange={(e) => onChange({ roleArn: e.target.value })}
                placeholder='arn:aws:iam::****:role/deployer'
                className={inputClassName}
                style={{ fontFamily: 'Satoshi, sans-serif' }}
              />
              <p className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
                AWS IAM Role ARN for deployment access
              </p>
            </div>

            <div className='flex flex-col gap-1.5'>
              <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
                External ID
              </label>
              <input
                type='text'
                value={data.externalId}
                onChange={(e) => onChange({ externalId: e.target.value })}
                placeholder='External ID for assume role'
                className={inputClassName}
                style={{ fontFamily: 'Satoshi, sans-serif' }}
              />
              <p className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
                Optional external ID for enhanced security
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
