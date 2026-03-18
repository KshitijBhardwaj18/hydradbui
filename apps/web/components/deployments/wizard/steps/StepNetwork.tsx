'use client';

import type { DeploymentFormData } from '../types';

const VPC_ENDPOINT_OPTIONS = [
  { id: 's3', label: 'S3', description: 'Amazon S3 gateway endpoint' },
  { id: 'ecr', label: 'ECR', description: 'Elastic Container Registry' },
  { id: 'sts', label: 'STS', description: 'Security Token Service' },
  { id: 'logs', label: 'CloudWatch Logs', description: 'CloudWatch Logs endpoint' },
];

interface Props {
  data: DeploymentFormData;
  onChange: (updates: Partial<DeploymentFormData>) => void;
}

const inputClassName =
  'h-10 w-full rounded-lg border-[0.7px] border-[#5B5B5B] bg-[#202020] px-3.5 py-2 text-base text-white placeholder:text-[#9A9A9A] focus:border-[#FF4400] focus:outline-none';
const labelClassName = 'text-base font-medium text-white';
const hintClassName = 'text-xs text-[#A7A7A7]';

export function StepNetwork({ data, onChange }: Props) {
  const toggleEndpoint = (id: string) => {
    const current = data.vpcEndpoints;
    const updated = current.includes(id) ? current.filter((e) => e !== id) : [...current, id];
    onChange({ vpcEndpoints: updated });
  };

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-lg font-semibold text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Network Configuration
        </h2>
        <p className='text-sm text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Configure VPC, subnets, and networking options
        </p>
      </div>

      <div
        className='flex flex-col gap-5 rounded-lg p-6 shadow-[0_1px_4px_0_rgba(12,12,13,0.05)]'
        style={{ backgroundColor: '#222222', border: '0.5px solid #5B5B5B' }}
      >
        <div className='flex flex-col gap-1.5'>
          <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
            VPC CIDR Block
          </label>
          <input
            type='text'
            value={data.vpcCidr}
            onChange={(e) => onChange({ vpcCidr: e.target.value })}
            placeholder='10.0.0.0/16'
            className={inputClassName}
            style={{ fontFamily: 'Satoshi, sans-serif' }}
          />
          <p className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
            IP address range for your VPC
          </p>
        </div>

        <div className='flex flex-col gap-3'>
          <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Public Subnets
          </label>
          <p className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Subnets with internet gateway access
          </p>
          <div className='grid grid-cols-1 gap-2 md:grid-cols-2'>
            {data.publicSubnets.map((subnet, idx) => (
              <input
                key={idx}
                type='text'
                value={subnet}
                onChange={(e) => {
                  const updated = [...data.publicSubnets];
                  updated[idx] = e.target.value;
                  onChange({ publicSubnets: updated });
                }}
                className={inputClassName}
                style={{ fontFamily: 'Satoshi, sans-serif' }}
              />
            ))}
          </div>
        </div>

        <div className='flex flex-col gap-3'>
          <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Private Subnets
          </label>
          <p className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Subnets with NAT gateway access
          </p>
          <div className='grid grid-cols-1 gap-2 md:grid-cols-2'>
            {data.privateSubnets.map((subnet, idx) => (
              <input
                key={idx}
                type='text'
                value={subnet}
                onChange={(e) => {
                  const updated = [...data.privateSubnets];
                  updated[idx] = e.target.value;
                  onChange({ privateSubnets: updated });
                }}
                className={inputClassName}
                style={{ fontFamily: 'Satoshi, sans-serif' }}
              />
            ))}
          </div>
        </div>

        <div className='border-t border-[#5B5B5B] pt-5'>
          <div className='flex flex-col gap-3'>
            <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
              VPC Service Endpoints (Optional)
            </label>
            <p className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
              AWS services accessible without internet
            </p>
            <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>
              {VPC_ENDPOINT_OPTIONS.map((ep) => (
                <div key={ep.id} className='flex items-start gap-2'>
                  <input
                    type='checkbox'
                    id={`ep-${ep.id}`}
                    checked={data.vpcEndpoints.includes(ep.id)}
                    onChange={() => toggleEndpoint(ep.id)}
                    className='mt-0.5 h-4 w-4 rounded border-[#5B5B5B] bg-[#202020] accent-[#FF4400] focus:ring-[#FF4400] focus:ring-offset-0'
                  />
                  <div className='flex flex-col'>
                    <label
                      htmlFor={`ep-${ep.id}`}
                      className='cursor-pointer text-sm text-white'
                      style={{ fontFamily: 'Satoshi, sans-serif' }}
                    >
                      {ep.label}
                    </label>
                    <span className='text-xs text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
                      {ep.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
