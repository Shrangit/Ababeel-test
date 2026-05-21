'use client';
import Pagination from '@/components/common/Pagination';
import PropertiesCard from '@/components/popertyComponents/PropertiesCard';
import PropertSideFilterCrad from '@/components/popertyComponents/PropertSideFilterCrad';
import { fetchAllProperties } from '@/redux/store/features/viewProperty/viewPropertySlice';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const LIMIT = 10;

const page = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const dispatch = useDispatch();

  const { properties, pagination } = useSelector((state) => state.viewProperty);

  useEffect(() => {
    dispatch(fetchAllProperties({ page: 1, limit: LIMIT }));
  }, []);

   const handlePageChange = (page = 1) => {
      setCurrentPage(page);
      dispatch(fetchAllProperties({page, limit: LIMIT }));
    };

  return (
    <div className="flex w-full pt-[30px] px-[25px] gap-[11px] ">
      {/* property - filter */}
      <div className="w-[45%] md:w-[35%] lg:w-[25%] h-full rounded-[5.6px] bg-[#FFFFFF] lg:border-[0.5px] lg:border-[#CBCBCB]">
        <PropertSideFilterCrad properties={properties} />
      </div>

      {/* property list card */}
      <div className="w-[55%] md:w-[65%] lg:w-[75%] h-full bg-[#FFFFFF] ">
        <PropertiesCard properties={properties} pagination={pagination} />

        {/* <Pagination/> */}
        <div className="mb-3">
          <Pagination
            currentPage={currentPage}
            totalPages={pagination?.totalPages}
            onPageChange={handlePageChange}
            totalItems={pagination?.totalItems}
          />
        </div>
      </div>
    </div>
  );
};

export default page;
