import { useState, useLayoutEffect, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import PureModal from 'react-pure-modal';
import { RxCross2 } from "react-icons/rx";
import { Menu } from '@mui/base/Menu';
import { MenuItem, menuItemClasses } from '@mui/base/MenuItem';
import { MenuButton } from '@mui/base/MenuButton';
import { Dropdown } from '@mui/base/Dropdown';
import { BarChart } from '@mui/x-charts/BarChart';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";
import styled, { useTheme } from 'styled-components';

import { FaChevronDown } from "react-icons/fa";
import { HiPencil } from "react-icons/hi";
import { StyledProfileFitness, StyledProfileHome } from '../../theme'
import bmiImage from '../../../assets/bmiImage.svg'
import { TextCom, ButtonCom, CheckMediaWidth, ProfileBlock } from '../../component'
import { useDispatch, useSelector } from 'react-redux';
import { GetUser, PostUser, checkDailyWater, getDailyMealInfo, getTotalWorkOut, getWeightHistory } from '../../store';
import { cutString, formatDate } from '../../utils';

const columns = [
  { id: 'no', label: 'No' },
  { id: 'name', label: 'Name', minWidth: 170 },
  { id: 'cal', label: 'Cals' },
  { id: 'carb', label: 'Carbs' },
  { id: 'protein', label: 'Protiens' },
  { id: 'fat', label: 'Fats' },
  { id: 'serving', label: 'Serving' }
  // {
  //   id: 'population',
  //   label: 'Population',
  //   minWidth: 170,
  //   align: 'right',
  //   format: (value) => value.toLocaleString('en-US'),
  // }
];


const OtherProfileFitness = () => {
  const theme = useTheme()
  const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
    maxHeight: 240,
    border: '1px solid',
    borderRadius: '6px',
    borderColor: theme.textColor,
    '&::-webkit-scrollbar': {
      display: 'none'
    }
  }))
  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: 'black',
      color: theme.textColor,
      zIndex: 0,

    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 14,
    },
  }));

  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
      backgroundColor: theme.textColor,
      '&:hover': {
        backgroundColor: theme.textColor,
      },
    },
    '&:hover': {
      backgroundColor: 'inherit !important',
    },
    '&:nth-of-type(even)': {
      backgroundColor: '#BA9930',
      '&:hover': {
        backgroundColor: '#BA9930 !important',
      },
    },
    // hide last border
    '&:last-child td, &:last-child th': {
      border: 0,
    },
  }));
  const cyan = {
    50: theme.textColor,
    100: '#BDEBF4',
    200: '#99D8E5',
    300: '#66BACC',
    400: '#1F94AD',
    500: '#0D5463',
    600: '#094855',
    700: '#063C47',
    800: '#043039',
    900: '#022127',
  };

  const grey = {
    50: '#F3F6F9',
    100: '#E5EAF2',
    200: '#DAE2ED',
    300: '#C7D0DD',
    400: '#B0B8C4',
    500: '#9DA8B7',
    600: '#6B7A90',
    700: '#434D5B',
    800: '#303740',
    900: '#1C2025',
  };


  function Styles() {
    // Replace this with your app logic for determining dark mode

    return (
      <style>{`
      .CustomMenuSimple--listbox {
        font-family: IBM Plex Sans, sans-serif;
        font-size: 0.875rem;
        box-sizing: border-box;
        padding: 6px;
        margin: 12px 0;
        min-width: 200px;
        border-radius: 12px;
        overflow: auto;
        outline: 0px;
        background: ${theme.primary};
        border: 1px solid ${theme.primary};
        color: ${grey[900]};
        box-shadow: 0px 4px 6px ${'rgba(0,0,0, 0.05)'
        };
      }

      .CustomMenuSimple--item {
        list-style: none;
        padding: 8px;
        border-radius: 8px;
        cursor: default;
        user-select: none;
      }

      .CustomMenuSimple--item:last-of-type {
        border-bottom: none;
      }

      .CustomMenuSimple--item.${menuItemClasses.focusVisible} {
        outline: 3px solid ${cyan[200]};
        background-color: ${theme.primary};
        color: ${grey[900]};
      }

      .CustomMenuSimple--item.${menuItemClasses.disabled} {
        color: ${grey[400]};
      }

      .CustomMenuSimple--item:hover:not(.${menuItemClasses.disabled}) {
        background-color: ${'#e6c353'};
        color: ${grey[900]};
      }

      .TriggerButtonSimple {
        font-family: IBM Plex Sans, sans-serif;
        font-weight: 600;
        font-size: 0.875rem;
        line-height: 1.5;
        padding: 8px 16px;
        border-radius: 8px;
        color: white;
        transition: all 150ms ease;
        cursor: pointer;
        background: ${theme.primary};
        border: 1px solid ${theme.primary};
        color: ${grey[900]};
        box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
      
        &:hover {
          background: ${'#b89936'};
          border-color: ${grey[300]};
        }
      
        &:active {
          background: ${theme.primary};
        }
      
      }


      .CustomMenuSimple {
        z-index: 1;
      }
      `}</style>
    );
  }
  const dispatch = useDispatch()
  const {userID:otherUserID, partnerID:otherPartnerID} = useParams()
  const otherUserData = useSelector((state) => state.auth.otherUser_data);
  const userData = useSelector((state) => state.auth.user_data)
  const [historyDate, setHistoryDate] = useState('2024')
  const [dailyEaten, setDailyEaten] = useState([])
  const [historyData, setHistoryData] = useState([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [waterInfo, setWaterInfo] = useState();
  const [page, setPage] = useState(0);
  const [profileInfo, setProfileInfo] = useState({
    age: 0,
    height_in: 0,
    height_ft: 0,
    weight: 0,
    neck: 0,
    calf: 0,
    waist: 0,
    wrist: 0,
    chest: 0,
    hip: 0,
    shoulders: 0,
    arms: 0,
    thigh: 0,
    bmi: 0
  })
  const [profileModal, setProfileModal] = useState(false)
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalWorkOut, setTotalWorkout] = useState()
  const [section, setSection] = useState('workout')
  console.log(historyDate, 'historyDate')
  const apiCaling = async () => {
    const obj = {
      filters: `[('partner_id','=',${otherPartnerID}),('date','>=','2024-01-01'),('date','<=','2024-12-30')]`
    }
    const result = await dispatch(getWeightHistory(obj))
    console.log('result', result.payload.data.results)
    if (result.payload.data.results.length > 0) {
      const obj = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

      result.payload.data.results.map((item) => {
        const month = Number(item.date.split('-')[1])
        if (month === 1) {
          obj[0] = obj[0] + item.weight
        } else if (month === 2) {
          obj[1] = obj[1] + item.weight
        } else if (month === 3) {
          obj[2] = obj[2] + item.weight
        } else if (month === 4) {
          obj[3] = obj[3] + item.weight
        } else if (month === 5) {
          obj[4] = obj[4] + item.weight
        } else if (month === 6) {
          obj[5] = obj[5] + item.weight
        } else if (month === 7) {
          obj[6] = obj[6] + item.weight
        } else if (month === 8) {
          obj[7] = obj[7] + item.weight
        } else if (month === 9) {
          obj[8] = obj[8] + item.weight
        } else if (month === 10) {
          obj[9] = obj[9] + item.weight
        } else if (month === 11) {
          obj[10] = obj[10] + item.weight
        } else if (month === 12) {
          obj[11] = obj[11] + item.weight
        }

      })
      setHistoryData(obj)

      console.log('obj', obj)
    }
  }
  const MealInfo = async () => {
    const obj = {
      filters: `[('partner_id','=',${otherPartnerID}),('date','>=','2024-01-24'),('date','<=','2024-12-24')]`
    }
    const resDailyEaten = await dispatch(getDailyMealInfo(obj))
    setDailyEaten(resDailyEaten.payload.data.results)
  }

  const WaterInfo = async () => {
    const obj = {
      filters: `[('date','=','${formatDate()}')]`
    }
    const response = await dispatch(checkDailyWater(obj))
    console.log(response, 'response')
    setWaterInfo(response.payload.data.count * 250)

  }

  useEffect(() => {
    apiCaling()
  }, [historyDate])

  useEffect(() => {
    apiCaling()
    MealInfo()
    WaterInfo()
  }, [])

  const ChangeSection = (value) => {
    section !== value && setSection(value)
  }
  const CallMealInfo = async (from) => {
    console.log(from);
    let obj;
    const data = formatDate();

    if (from == 'today') {
      obj = {
        filters: `[('partner_id','=',${otherPartnerID}),('date','>=','${data}'),('date','<=','${data}')]`
      }
    } else {
      const extractDate = data.split('-');
      let chgDate = Number(extractDate[2])
      chgDate = `${extractDate[0]}-${extractDate[1]}-${Number(extractDate[2]) + 7}`
      obj = {
        filters: `[('partner_id','=',${otherPartnerID}),('date','>=','${data}'),('date','<=','${chgDate}')]`
      }
    }
    const resDailyEaten = await dispatch(getDailyMealInfo(obj))
    setDailyEaten(resDailyEaten.payload.data.results)
  }
  const callWorkout = async () => {
    let startMonth = startDate.getUTCMonth() + 1; // months from 1-12
    if (startMonth < 10) startMonth = '0' + startMonth
    const startDay = startDate.getUTCDate();
    const startYear = startDate.getUTCFullYear();

    let endMonth = endDate.getUTCMonth() + 1; // months from 1-12
    if (endMonth < 10) endMonth = '0' + endMonth

    const endDay = endDate.getUTCDate();
    const endYear = endDate.getUTCFullYear();
    const FinalStartDate = startYear + "-" + startMonth + "-" + startDay;
    const FinalEndDate = endYear + "-" + endMonth + "-" + endDay;
    const obj = {
      filters: `[('partner_id','=',${otherPartnerID}),('date','>=','${FinalStartDate}'),('date','<=','${FinalEndDate}')]`
    }
    const resDailyEaten = await dispatch(getDailyMealInfo(obj))
    setDailyEaten(resDailyEaten.payload.data.results)
    console.log('hello')
    console.log(' hello', startDate)
    console.log('endDate', endDate)
  }
  const callFitness = async () => {
    let startMonth = startDate.getUTCMonth() + 1; // months from 1-12
    if (startMonth < 10) startMonth = '0' + startMonth
    const startDay = startDate.getUTCDate();
    const startYear = startDate.getUTCFullYear();

    let endMonth = endDate.getUTCMonth() + 1; // months from 1-12
    if (endMonth < 10) endMonth = '0' + endMonth

    const endDay = endDate.getUTCDate();
    const endYear = endDate.getUTCFullYear();
    const FinalStartDate = startYear + "-" + startMonth + "-" + startDay;
    const FinalEndDate = endYear + "-" + endMonth + "-" + endDay;
    const obj = {
      filters: `[('date','>=','${FinalStartDate}'),('date','<=','${FinalEndDate}')]`
    }
    const resTotalWorkout = await dispatch(getTotalWorkOut(obj))
    setTotalWorkout(resTotalWorkout?.payload?.data?.results)
  }
  const EditProfileInfo = async () => {
   console.log('data',profileInfo)
   const obj= {
    ...profileInfo,
    userId : userData.id
   }
   const res = await dispatch(PostUser(obj))
   await dispatch(GetUser(userData?.id))
   setProfileModal(false)
   console.log(res)
  }
  const ControlValue = (name, value) => {
    setProfileInfo({ ...profileInfo, [name]: value.length > 0 ? Number(value) : null })
  }
  return (
    <StyledProfileFitness>
      <ProfileBlock otherProfile={true}/>
      <div className="container-fluid px-0">
        <div className="row">
          <div className="col-md-6">
            <div className="your-body-measurement">
              <div className="d-flex justify-content-between align-items-center">
                <TextCom color={theme.textColor} size={20} className={'mb-3'}>Your Body Measurements</TextCom>
                
              </div>
              <div className="container-fluid px-2">
                <div className="row">

                  {
                    CheckMediaWidth()
                      ? null
                      :
                      <div className="col-md-3"></div>
                  }
                  <div className={`${CheckMediaWidth() ? "" : 'col-md-6'}`}>
                    <div className="cu-display">
                      <TextCom color={theme.textColor}>Age :</TextCom>
                      <TextCom color={theme.textColor}>{otherUserData?.age}</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color={theme.textColor}>Height :</TextCom>
                      <TextCom color={theme.textColor}>{otherUserData?.height_ft}ft {otherUserData?.height_in}in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color={theme.textColor}>Weight :</TextCom>
                      <TextCom color={theme.textColor}>{otherUserData?.weight} lb</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color={theme.textColor}>Neck :</TextCom>
                      <TextCom color={theme.textColor}>{otherUserData?.neck} in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color={theme.textColor}>Calf :</TextCom>
                      <TextCom color={theme.textColor}>{otherUserData?.calf} in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color={theme.textColor}>Wrist :</TextCom>
                      <TextCom color={theme.textColor}>{otherUserData?.wrist} in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color={theme.textColor}>Chest :</TextCom>
                      <TextCom color={theme.textColor}>{otherUserData?.chest} in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color={theme.textColor}>Hip :</TextCom>
                      <TextCom color={theme.textColor}>{otherUserData?.hip} in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color={theme.textColor}>Shoulders :</TextCom>
                      <TextCom color={theme.textColor}>{otherUserData?.shoulders} in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color={theme.textColor}>Arm :</TextCom>
                      <TextCom color={theme.textColor}>{otherUserData?.arms} in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color={theme.textColor}>Thigh :</TextCom>
                      <TextCom color={theme.textColor}>{otherUserData?.thigh} in</TextCom>
                    </div>
                  </div>
                  {
                    CheckMediaWidth()
                      ? null
                      :
                      <div className="col-md-3"></div>
                  }
                </div>

              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="container-fluid px-0">
              <div className="row">
                <div className="col-md-12">
                  <div className="bmi">
                    <TextCom color={theme.textColor} align={'center'} className={'mb-3'} size={23}>Your BMI</TextCom>
                    <img src={bmiImage} alt="" className="img-fluid w-100" />
                    <div className="straightline" />
                    <TextCom color={theme.textColor} className={'bmi-text'}>Your BMI is normal</TextCom>
                  </div>
                </div>
                <div className="col-md-12">
                  <div className="training-center-info">
                    <section className="training-center-info">
                      <TextCom color={theme.textColor} align={'center'} className={'mb-3'} size={20}>Training Center Info</TextCom>

                      <div className="container-fluid">
                        <div className="row">
                          <div className="col-md-6">
                            <TextCom color={theme.textColor} className={'mb-4'}>Member Type :</TextCom>
                            <TextCom color={theme.textColor} className={'mb-4'}>Expired Date:</TextCom>
                            <TextCom color={theme.textColor} className={'mb-4'}>Workout Type :</TextCom>
                            <TextCom color={theme.textColor} className={'mb-4'}>Level :</TextCom>

                          </div>
                          <div className="col-md-6">
                            <div className="d-flex justify-content-left align-items-center gap-2 mb-4">
                              <TextCom color={theme.textColor}>{otherUserData?.member_plan_id.member_type}</TextCom>
                              {/* <GiCutDiamond fill="#b9f2ff" />
                               */}
                              
                            </div>
                            <TextCom color={theme.textColor} className={'mb-4'}>after {otherUserData?.member_plan_id.duration}</TextCom>
                            <TextCom color={theme.textColor} className={'mb-4'}>{otherUserData?.main_goal_body_type}</TextCom>
                            <TextCom color={theme.textColor} className={'mb-4'}>{otherUserData?.proficient_level}</TextCom>

                          </div>
                        </div>
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="work-history-chart">
        <div className="d-flex justify-content-between align-items-center">
          <TextCom color={theme.textColor} size={20} className={'fw-bold'}>Your Weight History</TextCom>
          <Dropdown
          >
            <MenuButton className="TriggerButtonSimple" onClick={(e) => setHistoryDate(historyDate)}
            >{historyDate} <FaChevronDown /></MenuButton>

            <Menu
              className="CustomMenuSimple"
              slotProps={{
                listbox: { className: 'CustomMenuSimple--listbox' },
              }}
            >
              <MenuItem
                className="CustomMenuSimple--item"
                onClick={(e) => setHistoryDate('2024')}

              >
                2024
              </MenuItem>
              <MenuItem
                className="CustomMenuSimple--item"
                onClick={(e) => setHistoryDate('2023')}

              >
                2023
              </MenuItem>
              <MenuItem
                className="CustomMenuSimple--item"
                onClick={(e) => setHistoryDate('2022')}

              >
                2022
              </MenuItem>
              <MenuItem
                className="CustomMenuSimple--item"
                onClick={() => setHistoryDate('2021')}
              >
                2021
              </MenuItem>
            </Menu>
            <Styles />
          </Dropdown>
        </div>
        <div className="d-flex justify-content-center align-items-center">
          <BarChart
            series={[{ data: historyData, color: theme.textColor, label: 'Your Weight Per Month' }]}
            xAxis={[{

              scaleType: 'band',
              data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
              tickLabelStyle: {
                fill: 'white'
              }
            }]}
            sx={{
              '.MuiChartsAxis-line': {
                stroke: 'white !important'
              },
              '.MuiChartsAxis-tick': {
                stroke: 'white !important'
              },
              '.MuiChartsLegend-root': {
                'text': {
                  color: theme.textColor,
                  fill: theme.textColor
                }
              }
            }}
            height={500}
            width={600}
            leftAxis={null}
          />
        </div>
        <div className="info mt-4">
          <div className="d-flex justify-content-center align-items-center gap-3 mb-3">
            <ButtonCom className='px-3 py-2' onClick={() => ChangeSection('workout')}>Workout</ButtonCom>
            <ButtonCom className='px-3 py-2' onClick={() => ChangeSection('meal')}>&nbsp;&nbsp;Meal&nbsp;&nbsp;</ButtonCom>
            <ButtonCom className='px-3 py-2' onClick={() => ChangeSection('water')}>&nbsp;Water&nbsp;</ButtonCom>
          </div>

          <div className="main-group">
            {
              section === 'workout' &&
              <div className="workout">
                <div className="d-flex justify-content-start align-items-center gap-3 mb-3">
                  <ButtonCom className='px-3 py-2' >Today</ButtonCom>
                  {/* <ButtonCom className='px-3 py-2' >Last 7 days</ButtonCom> */}
                </div>
                <div className="d-flex justify-content-start align-items-center gap-3 mb-3">
                  <TextCom color={theme.textColor}>From :</TextCom>
                  <DatePicker selected={startDate} onChange={(date) => setStartDate(new Date(date))} />
                  <TextCom color={theme.textColor}>To :</TextCom>
                  <DatePicker selected={endDate} onChange={(date) => setEndDate(new Date(date))} />
                  <ButtonCom className='px-2 py-1' onClick={() => callFitness()}>Filter</ButtonCom>
                </div>

                <div className="d-flex justify-content-start align-items-start flex-column gap-2 p-3 workout-information">
                  <div className="d-flex justify-content-start align-items-center gap-3 mb-3">
                    <TextCom>From Date :</TextCom>
                    <TextCom> - </TextCom>
                  </div>

                  <div className="d-flex justify-content-start align-items-center gap-3 mb-3">
                    <TextCom>To Date :</TextCom>
                    <TextCom> - </TextCom>
                  </div>

                  <div className="d-flex justify-content-start align-items-center gap-3 mb-3">
                    <TextCom>Total Workout Minutes :</TextCom>
                    <TextCom> {totalWorkOut?.total_time}</TextCom>
                  </div>

                  <div className="d-flex justify-content-start align-items-center gap-3 mb-3">
                    <TextCom>Total Calories Burnt:</TextCom>
                    <TextCom> {totalWorkOut?.total_calories} </TextCom>
                  </div>
                </div>
              </div>
            }
            {
              section === 'meal' &&
              <>
                <div className="d-flex justify-content-start align-items-center gap-3 mb-3">
                  <ButtonCom className='px-3 py-2' onClick={() => CallMealInfo('today')}>Today</ButtonCom>
                  {/* <ButtonCom className='px-3 py-2' onClick={() => CallMealInfo('last')}>Last 7 days</ButtonCom> */}
                </div>
                <div className="d-flex justify-content-start align-items-center gap-3 mb-3">
                  <TextCom color={theme.textColor}>From :</TextCom>
                  <DatePicker selected={startDate} onChange={(date) => setStartDate(date)} className='zIndex-30' />
                  <TextCom color={theme.textColor}>To :</TextCom>
                  <DatePicker selected={endDate} onChange={(date) => setEndDate(date)} className='zIndex-30' />
                  <ButtonCom className='px-2 py-1' onClick={() => callWorkout()}>Filter</ButtonCom>
                </div>

                <Paper sx={{ width: '100%', overflow: 'hidden' }}>
                  <StyledTableContainer>
                    <Table stickyHeader aria-label="sticky table">
                      <TableHead>
                        <StyledTableRow>
                          {columns.map((column) => (
                            <StyledTableCell
                              key={column.id}
                              align={column.align}
                              style={{ minWidth: column.minWidth }}
                            >
                              {column.label}
                            </StyledTableCell>
                          ))}
                        </StyledTableRow>
                      </TableHead>
                      <TableBody>
                        {
                          dailyEaten.length > 0 && dailyEaten.map((day, index) => (
                            <StyledTableRow hover role="checkbox" tabIndex={-1} key={index}>
                              {/* {columns.map((column) => {
                        const value = row[column.id];
                        return ( */}
                              <StyledTableCell>
                                {index + 1}
                              </StyledTableCell>
                              <StyledTableCell>
                                {day.meal_id.name}
                              </StyledTableCell>
                              <StyledTableCell>
                                {cutString(day.meal_id.cal * day.count ?? 1, 4)}
                              </StyledTableCell>
                              <StyledTableCell>
                                {cutString(day.meal_id.carb * day.count ?? 1, 4)}
                              </StyledTableCell>
                              <StyledTableCell>
                                {cutString(day.meal_id.protein * day.count ?? 1, 4)}
                              </StyledTableCell>
                              <StyledTableCell>
                                {cutString(day.meal_id.fat * day.count ?? 1, 4)}
                              </StyledTableCell>
                              <StyledTableCell>
                                {day.count}
                                {/* {quantityButton(row.quantity ?? 1, index)} */}
                              </StyledTableCell>
                              {/* );
                      })} */}
                            </StyledTableRow>
                          ))
                        }
                      </TableBody>
                    </Table>
                  </StyledTableContainer>
                  {/* <TablePagination
                rowsPerPageOptions={[5,10, 25, 100]}
                component="div"
                count={rows.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              /> */}
                </Paper>
              </>
            }
            {
              section === 'water' &&
              <>
                <div className="h-100 d-flex justify-content-center align-items-center gap-3">
                  <div className="circle"></div>
                  <TextCom color={theme.textColor}>You Drunk {waterInfo}/3000 ML of Your Daily Mission.</TextCom>

                </div>
              </>
            }
          </div>

        </div>
      </div>
      <PureModal
        replace={true}
        isOpen={profileModal}
        scrollable={true}
        onClose={() => {
          setProfileModal(false);
          return true;
        }}
      >
        <div className="modalForm">
          {/* <div className="d-flex justify-content-center align-items-center cross-sign" onClick={() => { setProfileModal(false); return true }}>
            <RxCross2 size={25} />
          </div> */}
          <br />

          <div className="container-fluid">
            <div className="flex-input">
              <TextCom color={theme.textColor}>Age :</TextCom>
              <div className="input-style">
                <input
                  type="text"
                  id="yoe"
                  name="yoe"
                  onChange={(e) => ControlValue("age", e.target.value)}
                />
              </div>
            </div>

            <div className="flex-input">
              <TextCom color={theme.textColor}>Height :</TextCom>
              <div className="input-style">
                <input
                  type="text"
                  id="yoe"
                  name="yoe"
                  onChange={(e) => ControlValue("height_ft", e.target.value)}

                />
                <TextCom color={theme.textColor}>ft</TextCom>
                <input
                  type="text"
                  id="yoe"
                  name="yoe"
                  onChange={(e) => ControlValue("height_in", e.target.value)}

                />
                <TextCom color={theme.textColor}>in</TextCom>

              </div>
            </div>

                <div className="flex-input d-flex justify-content-between">
                  <TextCom color={theme.textColor}>Weight :</TextCom>
                  <div className="d-flex justify-content-end align-items-end right-side-input">
                    <div className="input-style w-100">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                        onChange={(e) => ControlValue("weight", e.target.value)}

                      />
                    </div>
                    <TextCom color={theme.textColor}>lb</TextCom>
                  </div>
                </div>

                <div className="flex-input d-flex justify-content-between">
                  <TextCom color={theme.textColor}>Neck :</TextCom>
                  <div className="d-flex justify-content-end align-items-end right-side-input">
                    <div className="input-style w-100">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                        onChange={(e) => ControlValue("neck", e.target.value)}

                      />
                    </div>
                    <TextCom color={theme.textColor}>in</TextCom>
                  </div>
                </div>

                <div className="flex-input d-flex justify-content-between">
                  <TextCom color={theme.textColor}>Calf :</TextCom>
                  <div className="d-flex justify-content-end align-items-end right-side-input">

                    <div className="input-style  w-100">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                        onChange={(e) => ControlValue("calf", e.target.value)}

                      />
                    </div>
                    <TextCom color={theme.textColor}>in</TextCom>
                  </div>
                </div>

                <div className="flex-input d-flex justify-content-between">
                  <TextCom color={theme.textColor}>Wrist :</TextCom>
                  <div className="d-flex justify-content-end align-items-end right-side-input">

                    <div className="input-style  w-100">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                        onChange={(e) => ControlValue("wrist", e.target.value)}

                      />
                    </div>
                    <TextCom color={theme.textColor}>in</TextCom>
                  </div>
                </div>
                <div className="flex-input d-flex justify-content-between">
                  <TextCom color={theme.textColor}>Waist :</TextCom>
                  <div className="d-flex justify-content-end align-items-end right-side-input">

                    <div className="input-style  w-100">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                        onChange={(e) => ControlValue("waist", e.target.value)}

                      />
                    </div>
                    <TextCom color={theme.textColor}>in</TextCom>
                  </div>
                </div>


                <div className="flex-input d-flex justify-content-between">
                  <TextCom color={theme.textColor}>Chest :</TextCom>
                  <div className="d-flex justify-content-end align-items-end right-side-input">

                    <div className="input-style  w-100">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                        onChange={(e) => ControlValue("chest", e.target.value)}

                      />
                    </div>
                    <TextCom color={theme.textColor}>in</TextCom>
                  </div>
                </div>

                <div className="flex-input d-flex justify-content-between">
                  <TextCom color={theme.textColor}>Hip :</TextCom>
                  <div className="d-flex justify-content-end align-items-end right-side-input">

                    <div className="input-style  w-100">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                        onChange={(e) => ControlValue("hip", e.target.value)}
                      />
                    </div>
                    <TextCom color={theme.textColor}>in</TextCom>
                  </div>
                </div>

                <div className="flex-input d-flex justify-content-between">
                  <TextCom color={theme.textColor}>Shoulder:</TextCom>
                  <div className="d-flex justify-content-end align-items-end right-side-input">

                    <div className="input-style w-100">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                        onChange={(e) => ControlValue("shoulders", e.target.value)}

                      />
                    </div>
                    <TextCom color={theme.textColor}>in</TextCom>
                  </div>
                </div>

                <div className="flex-input d-flex justify-content-between">
                  <TextCom color={theme.textColor}>Arms :</TextCom>
                  <div className="d-flex justify-content-end align-items-end right-side-input">

                    <div className="input-style  w-100">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                        onChange={(e) => ControlValue("arms", e.target.value)}

                      />
                    </div>
                    <TextCom color={theme.textColor}>in</TextCom>
                  </div>

                </div>
                <div className="flex-input d-flex justify-content-between">
                  <TextCom color={theme.textColor}>Thigh :</TextCom>
                  <div className="d-flex justify-content-end align-items-end right-side-input">

                    <div className="input-style  w-100">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                        onChange={(e) => ControlValue("thigh", e.target.value)}

                      />
                    </div>
                    <TextCom color={theme.textColor}>in</TextCom>
                  </div>
                </div>

                <ButtonCom className='mt-3' onClick={()=> EditProfileInfo()}>Submit</ButtonCom>

          </div>
        </div>

      </PureModal>
    </StyledProfileFitness>
  )
}




export { OtherProfileFitness }