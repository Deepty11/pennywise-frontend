// src/utility/categories.js
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import RestaurantOutlinedIcon from '@mui/icons-material/RestaurantOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import LocalHospitalOutlinedIcon from '@mui/icons-material/LocalHospitalOutlined';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import MovieOutlinedIcon from '@mui/icons-material/MovieOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import DirectionsCarOutlinedIcon from '@mui/icons-material/DirectionsCarOutlined';
import PhoneAndroidOutlinedIcon from '@mui/icons-material/PhoneAndroidOutlined';
import FlightTakeoffOutlinedIcon from '@mui/icons-material/FlightTakeoffOutlined';
import MoreHorizOutlinedIcon from '@mui/icons-material/MoreHorizOutlined';

export const EXPENSE_CATEGORIES = [
    { id: '1', name: 'Housing', icon: HomeOutlinedIcon, color: '#8a2512', bg: 'bg-[#fdf0ed]' },
    { id: '2', name: 'Food', icon: RestaurantOutlinedIcon, color: '#ff8c00', bg: 'bg-[#fff0db]' },
    { id: '3', name: 'Utility bills', icon: ReceiptLongOutlinedIcon, color: '#6b8e23', bg: 'bg-[#f0f4ea]' },
    { id: '4', name: 'Health Care', icon: LocalHospitalOutlinedIcon, color: '#dc2626', bg: 'bg-[#fef2f2]' },
    { id: '5', name: 'Debt Repayment', icon: CreditCardOutlinedIcon, color: '#7c3aed', bg: 'bg-[#f5f3ff]' },
    { id: '6', name: 'Entertainment', icon: MovieOutlinedIcon, color: '#bc8f8f', bg: 'bg-[#fbf4f4]' },
    { id: '7', name: 'Family Education', icon: SchoolOutlinedIcon, color: '#2563eb', bg: 'bg-[#eff6ff]' },
    { id: '8', name: 'Transportation', icon: DirectionsCarOutlinedIcon, color: '#0d9488', bg: 'bg-[#f0fdfa]' },
    { id: '9', name: 'Mobile bill', icon: PhoneAndroidOutlinedIcon, color: '#d97706', bg: 'bg-[#fffbeb]' },
    { id: '10', name: 'Travel & Socializing', icon: FlightTakeoffOutlinedIcon, color: '#eba83a', bg: 'bg-[#fef6e6]' },
    { id: '11', name: 'Others', icon: MoreHorizOutlinedIcon, color: '#6b7280', bg: 'bg-[#f9fafb]' },
];