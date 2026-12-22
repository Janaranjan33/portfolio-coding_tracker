import { useCallback, useEffect, useState } from 'react';
import api from '../../lib/api';
export function useDsaTracker() {
  const [data,setData]=useState({problems:[],stats:{total:0,easy:0,medium:0,hard:0}});
  const [loading,setLoading]=useState(true); const [error,setError]=useState('');
  const refresh=useCallback(async()=>{try{setLoading(true);const {data}=await api.get('/api/dsa');setData(data);setError('')}catch(error){const message=error.response?.data?.message;setError(message?`Unable to load tracker data: ${message}`:'Unable to load tracker data. Check that the backend is running.')}finally{setLoading(false)}},[]);
  useEffect(()=>{refresh()},[refresh]);
  return { ...data, loading, error, refresh };
}
