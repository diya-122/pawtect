import Link from 'next/link';
import { ChartBarIcon, HandRaisedIcon, HeartIcon, MapIcon } from '@heroicons/react/24/outline';

const stats = [
  { name: 'Total Rescues', value: '12,458' },
  { name: 'Verified Shelters', value: '320' },
  { name: 'Dogs Under Treatment', value: '1,892' },
  { name: 'Successful Adoptions', value: '8,241' },
];

const features = [
  {
    name: 'Track Dogs in Real-time',
    description: 'Follow rescued dogs through their journey from rescue to adoption with our QR-based tracking system.',
    icon: MapIcon,
  },
  {
    name: 'Report Animal Cruelty',
    description: 'Quick and easy reporting system with AI-powered prioritization for faster response times.',
    icon: HandRaisedIcon,
  },
  {
    name: 'Transparent Operations',
    description: 'Blockchain-backed transparency ensures all records are immutable and verifiable.',
    icon: ChartBarIcon,
  },
  {
    name: 'Support Animal Welfare',
    description: 'Partner with verified shelters and contribute to animal welfare through donations and adoption.',
    icon: HeartIcon,
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <div className="relative isolate pt-14">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Protecting Our Furry Friends, One Paw at a Time
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Join our mission to create a safer world for animals through technology-driven welfare tracking and protection.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/track"
                className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Track a Dog
              </Link>
              <Link href="/report" className="text-sm font-semibold leading-6 text-gray-900">
                Report Cruelty <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Making a Difference Together
              </h2>
              <p className="mt-4 text-lg leading-8 text-gray-600">
                Every rescue, every shelter, and every adoption counts towards creating a better world for our animal friends.
              </p>
            </div>
            <dl className="mt-16 grid grid-cols-1 gap-0.5 overflow-hidden rounded-2xl text-center sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.name} className="flex flex-col bg-gray-400/5 p-8">
                  <dt className="text-sm font-semibold leading-6 text-gray-600">{stat.name}</dt>
                  <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-indigo-600">Advanced Protection</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to help protect animals
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Our platform combines cutting-edge technology with compassionate care to ensure the best possible outcomes for animals in need.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
              {features.map((feature) => (
                <div key={feature.name} className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                    <feature.icon className="h-5 w-5 flex-none text-indigo-600" aria-hidden="true" />
                    {feature.name}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{feature.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </main>
  );
}
