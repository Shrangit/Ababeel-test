'use client';
import ConstructedHouseTab from '@/components/popertyComponents/ConstructedHouseTab';
import ConstructedShopTab from '@/components/popertyComponents/ConstructedShopTab';
import FlatTab from '@/components/popertyComponents/FlatTab';
import PlotTab from '@/components/popertyComponents/PlotTab';
import { getCurrentUser } from '@/utils/permissions';
import Cookies from 'js-cookie';
import React, { useState } from 'react';

const Page = () => {
  const tabs = ['Constructed House', 'Flat', 'Commercial Shop', 'Plot'];
  const [activeTab, setActiveTab] = useState(0);
  const [category, setCategory] = useState('Constructed House');
  const [siteId, setSiteId] = useState(null);

  const user = JSON.parse(localStorage.getItem('loginUser'));
  console.log('user in property ->', user?.id);

 

  const handleTabClick = (index) => {
    setActiveTab(index);
    setCategory(tabs[index]);
  };

  // let userData = Cookies.get('token');
  // console.log(userData)

  return (
    <div className="w-full pl-7 pr-4 pt-4 overflow-x-hidden">
      <div className="flex flex-col mt-4 w-full h-full px-8 bg-white rounded-[34px] pt-8 border border-[#D3CFFA]">
        <h1 className="text-black text-[24px] md:text-[32px] font-semibold leading-none tracking-[-0.32px]">
          Add property
        </h1>

        {/* Tabs */}
        <div className="w-full sm:w-[550px] bg-[#F1F0FE] mt-5 mb-5 rounded-[7px] overflow-x-auto whitespace-nowrap">
          <div className="relative flex min-w-[400px] sm:min-w-0">
            {tabs.map((tab, index) => (
              <button
                key={index}
                onClick={() => handleTabClick(index)}
                className={`relative flex-1 px-4 sm:px-6 py-3 sm:py-4 text-[14px] sm:text-[16px] font-medium text-[#3C3C3C]
                    cursor-pointer transition-colors duration-200 text-center`}
              >
                {tab}
                {activeTab === index && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary transition-all duration-300 rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* put here components based on tab selected */}
        {activeTab === 0 && (
          <div>
            <ConstructedHouseTab category={category} siteId={siteId} setSiteId={setSiteId} 
              user={user}
            />
          </div>
        )}
        {activeTab === 1 && (
          <div>
            <FlatTab siteId={siteId} setSiteId={setSiteId} category={category}
            user={user}
             />
          </div>
        )}
        {activeTab === 2 && (
          <div>
            <ConstructedShopTab siteId={siteId} setSiteId={setSiteId} category={category}
            user={user}
             />
          </div>
        )}
        {activeTab === 3 && (
          <div>
            <PlotTab siteId={siteId} setSiteId={setSiteId} category={category} 
              user={user}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
