import Image from 'next/image';

export default function Home() {
  return (
    <div className='flex min-h-screen items-center justify-center px-4 font-sans dark:bg-black'>
      <div className='w-full max-w-4xl text-center'>
        <h1 className='text-3xl sm:text-4xl md:text-7xl font-bold'>
          Razed On Fastpitch
        </h1>

        <div className='relative mx-auto my-6 sm:my-10 md:my-16 h-40 sm:h-56 md:h-100 w-full max-w-xs sm:max-w-md md:max-w-lg'>
          <Image
            src='/logo.png'
            alt='Razed on Fastpitch logo'
            fill
            priority
            className='object-contain'
          />
        </div>

        <h2 className='text-2xl sm:text-3xl md:text-6xl'>Coming Soon!</h2>
      </div>
    </div>
  );
}
