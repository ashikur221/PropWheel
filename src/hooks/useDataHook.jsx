import { DataContext } from '@/context';
import React, { useContext } from 'react';

export const useDataHook = () => {
    return useContext(DataContext);
};

