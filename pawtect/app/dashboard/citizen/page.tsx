'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { Tab } from '@headlessui/react';
import { ChartBarIcon, DocumentTextIcon, HeartIcon } from '@heroicons/react/24/outline';

const tabs = [
  { name: 'My Reports', icon: DocumentTextIcon },
  { name: 'Track a Dog', icon: ChartBarIcon },
  { name: 'Adopt/Donate', icon: HeartIcon },
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export default function CitizenDashboard() {
  const { data: session } = useSession();
  const [selectedTab, setSelectedTab] = useState(0);

  // Mock data - replace with real data from your API
  const reports = [
    {
      id: 'RPT-001',
      status: 'Pending',
      date: '2025-10-30',
      description: 'Dog found injured near Main Street',
      location: 'Main Street Park',
    },
    {
      id: 'RPT-002',
      status: 'Verified',
      date: '2025-10-29',
      description: 'Stray dogs in residential area',
      location: 'Oak Avenue',
    },
  ];

  const trackedDogs = [
    {
      id: 'DOG-001',
      name: 'Max',
      status: 'Under Treatment',
      location: 'City Shelter',
      lastUpdate: '2025-10-30',
    },
    {
      id: 'DOG-002',
      name: 'Luna',
      status: 'Available for Adoption',
      location: 'Happy Paws Shelter',
      lastUpdate: '2025-10-29',
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Welcome, {session?.user?.name || 'Citizen'}</h1>
            <p className="mt-1 text-sm text-gray-500">
              Track your reports and help animals in need
            </p>
          </div>

          <div className="bg-white rounded-lg shadow">
            <Tab.Group selectedIndex={selectedTab} onChange={setSelectedTab}>
              <Tab.List className="flex space-x-1 rounded-t-lg bg-gray-50 p-1">
                {tabs.map((tab) => (
                  <Tab
                    key={tab.name}
                    className={({ selected }) =>
                      classNames(
                        'flex items-center gap-2 w-full rounded-lg py-2.5 text-sm font-medium leading-5',
                        'focus:outline-none focus:ring-2 ring-offset-2 ring-offset-blue-400 ring-white ring-opacity-60',
                        selected
                          ? 'bg-white text-blue-600 shadow'
                          : 'text-gray-600 hover:bg-white/[0.12] hover:text-blue-600'
                      )
                    }
                  >
                    <tab.icon className="h-5 w-5" />
                    {tab.name}
                  </Tab>
                ))}
              </Tab.List>
              <Tab.Panels className="p-4">
                <Tab.Panel>
                  <div className="space-y-4">
                    {reports.map((report) => (
                      <div
                        key={report.id}
                        className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-medium text-gray-900">{report.id}</h3>
                            <p className="mt-1 text-sm text-gray-500">{report.description}</p>
                          </div>
                          <span
                            className={classNames(
                              'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                              report.status === 'Pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-green-100 text-green-800'
                            )}
                          >
                            {report.status}
                          </span>
                        </div>
                        <div className="mt-4 flex justify-between text-sm text-gray-500">
                          <span>{report.location}</span>
                          <span>{report.date}</span>
                        </div>
                      </div>
                    ))}
                    <Link
                      href="/report"
                      className="block text-center w-full rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                      Submit New Report
                    </Link>
                  </div>
                </Tab.Panel>

                <Tab.Panel>
                  <div className="space-y-4">
                    {trackedDogs.map((dog) => (
                      <div
                        key={dog.id}
                        className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-medium text-gray-900">{dog.name}</h3>
                            <p className="mt-1 text-sm text-gray-500">ID: {dog.id}</p>
                          </div>
                          <span
                            className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-blue-100 text-blue-800"
                          >
                            {dog.status}
                          </span>
                        </div>
                        <div className="mt-4 flex justify-between text-sm text-gray-500">
                          <span>{dog.location}</span>
                          <span>Last updated: {dog.lastUpdate}</span>
                        </div>
                      </div>
                    ))}
                    <div className="flex justify-center">
                      <div className="relative mt-2 rounded-md shadow-sm max-w-md w-full">
                        <input
                          type="text"
                          name="search"
                          id="search"
                          className="block w-full rounded-md border-0 py-1.5 pl-4 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                          placeholder="Enter Dog ID or Scan QR Code"
                        />
                        <button
                          type="button"
                          className="absolute inset-y-0 right-0 flex items-center pr-3 text-indigo-600 hover:text-indigo-500"
                        >
                          Search
                        </button>
                      </div>
                    </div>
                  </div>
                </Tab.Panel>

                <Tab.Panel>
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-lg font-medium text-gray-900">Available for Adoption</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Give a forever home to a furry friend
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {trackedDogs
                        .filter((dog) => dog.status === 'Available for Adoption')
                        .map((dog) => (
                          <div
                            key={dog.id}
                            className="relative flex items-center space-x-3 rounded-lg border border-gray-300 bg-white px-6 py-5 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 hover:border-gray-400"
                          >
                            <div className="min-w-0 flex-1">
                              <a href="#" className="focus:outline-none">
                                <span className="absolute inset-0" aria-hidden="true" />
                                <p className="text-sm font-medium text-gray-900">{dog.name}</p>
                                <p className="truncate text-sm text-gray-500">At {dog.location}</p>
                              </a>
                            </div>
                          </div>
                        ))}
                    </div>

                    <div className="text-center">
                      <h3 className="text-lg font-medium text-gray-900">Support Our Mission</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Your donation helps us rescue and care for more animals
                      </p>
                      <button
                        type="button"
                        className="mt-4 inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                      >
                        Donate Now
                      </button>
                    </div>
                  </div>
                </Tab.Panel>
              </Tab.Panels>
            </Tab.Group>
          </div>
        </div>
      </div>
    </div>
  );
}