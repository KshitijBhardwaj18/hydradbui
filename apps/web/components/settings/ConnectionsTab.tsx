'use client';

export function ConnectionsTab() {
  return (
    <div className='flex flex-col gap-6'>
      <div
        className='rounded-lg bg-[#222222] p-6 shadow-[0_1px_4px_0_rgba(12,12,13,0.05)]'
        style={{ border: '0.5px solid #5B5B5B' }}
      >
        <div className='mb-5 flex flex-col gap-1'>
          <h2 className='text-lg font-semibold text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
            AWS Connection
          </h2>
          <p className='text-base text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Manage your AWS infrastructure connection
          </p>
        </div>

        <div className='mb-5 grid grid-cols-1 gap-4 md:grid-cols-2'>
          <div className='flex flex-col gap-1.5'>
            <label className='text-base font-medium text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Role ARN
            </label>
            <input
              readOnly
              placeholder='arn:aws:iam::****:role/deployer'
              className='rounded-lg border-[0.7px] border-[#5B5B5B] bg-[#202020] px-3.5 py-2 text-base text-white placeholder:text-[#9A9A9A] focus:outline-none'
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            />
          </div>
          <div className='flex flex-col gap-1.5'>
            <label className='text-base font-medium text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Region
            </label>
            <input
              readOnly
              placeholder='US East (N. Virginia)'
              className='rounded-lg border-[0.7px] border-[#5B5B5B] bg-[#202020] px-3.5 py-2 text-base text-white placeholder:text-[#9A9A9A] focus:outline-none'
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            />
          </div>
        </div>

        <div className='flex items-center justify-between rounded-lg p-4' style={{ border: '0.5px solid #5B5B5B' }}>
          <div className='flex flex-col gap-0.5'>
            <div className='flex items-center gap-2'>
              <h3 className='text-sm font-semibold text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
                Connected
              </h3>
              <span className='h-2.5 w-2.5 rounded-full bg-emerald-500' />
            </div>
            <p className='text-xs text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Last verified 2 hours ago
            </p>
          </div>
          <button
            className='rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/5'
            style={{ border: '0.67px solid #A7A7A7', fontFamily: 'Satoshi, sans-serif' }}
          >
            Re-verify connection
          </button>
        </div>
      </div>
    </div>
  );
}
