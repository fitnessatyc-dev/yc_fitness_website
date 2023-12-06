import { useState, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';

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
import styled from 'styled-components';

import { FaChevronDown } from "react-icons/fa";
import { GiCutDiamond } from 'react-icons/gi'
import { IoArrowRedoOutline } from "react-icons/io5";
import { CgGym } from "react-icons/cg";
import { AiOutlineQuestionCircle } from "react-icons/ai"
import { BiWorld } from "react-icons/bi";
import { IoCartOutline } from "react-icons/io5";
import { BsThreeDotsVertical } from "react-icons/bs";
import { HiPencil } from "react-icons/hi";
import { StyledProfileFitness, StyledProfileHome } from '../../theme'
import ProfileBg from '../../../assets/profilebg.svg'
import ProfileImg from '../../../assets/profileimg.svg'
import bmiImage from '../../../assets/bmiImage.svg'
import { TextCom, ButtonCom, CheckMediaWidth } from '../../component'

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
const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  maxHeight: 240,
  border: '1px solid',
  borderRadius: '6px',
  borderColor: '#D4AF37',
  '&::-webkit-scrollbar': {
    display: 'none'
  }
}))
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: 'black',
    color: '#D4AF37',
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: '#D4AF37',
    '&:hover': {
      backgroundColor: '#D4AF37 !important',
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

const ProfileFitness = () => {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [section, setSection] = useState('workout')
  const createHandleMenuClick = (menuItem) => {
    return () => {
      console.log(`Clicked on ${menuItem}`);
    };
  };
  const ChangeSection = (value) => {
    section !== value && setSection(value)
  }
  function createData(no, name, cal, carb, protein, fat, serving) {
    return { no, name, cal, carb, protein, fat, serving };
  }
  const rows = [
    createData(1, 'A bowl of Rice', '300', '200', '80', '40', '2'),
    createData(2, 'A bowl of Rice', '300', '200', '80', '40', '2'),
    createData(3, 'A bowl of Rice', '300', '200', '80', '40', '2'),
    createData(1, 'A bowl of Rice', '300', '200', '80', '40', '2'),
    createData(2, 'A bowl of Rice', '300', '200', '80', '40', '2'),
    createData(3, 'A bowl of Rice', '300', '200', '80', '40', '2'),
    createData(1, 'A bowl of Rice', '300', '200', '80', '40', '2'),
    createData(2, 'A bowl of Rice', '300', '200', '80', '40', '2'),
    createData(3, 'A bowl of Rice', '300', '200', '80', '40', '2'),
    createData(1, 'A bowl of Rice', '300', '200', '80', '40', '2'),
    createData(2, 'A bowl of Rice', '300', '200', '80', '40', '2'),
    createData(3, 'A bowl of Rice', '300', '200', '80', '40', '2'),

  ];
  return (
    <StyledProfileFitness>
      <div className="banner">
        <img src={ProfileBg} alt="" className='w-100' />
      </div>
      <div className="profile-info mb-2">
        <div className="d-flex justify-content-start align-items-center gap-4 mb-3">
          <div className="profile-img">
            <img src={ProfileImg} alt="" width={100} height={100} />
          </div>
          <div>
            <div className="d-flex justify-content-start align-items-center gap-1">
              <TextCom color={'#D4AF37'} size={20} className={'fw-bold'}>Mg Mya</TextCom>
              <GiCutDiamond fill="#b9f2ff " />
              <HiPencil fill='#D4AF37' />
            </div>
            <div className="d-flex justify-content-start align-items-center gap-1 mb-3">
              <TextCom color={'#D4AF37'} size='16'>Bio</TextCom>
              <HiPencil fill='#D4AF37' />
            </div>
            <div className="d-flex justify-content-start align-items-center gap-1">
              <ButtonCom className='px-3'>Edit Profile</ButtonCom>
              <ButtonCom icon={<IoArrowRedoOutline size={23} />} />
              <BsThreeDotsVertical fill='#D4AF37' size={25} />
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center">
          <div className='d-flex justify-content-left align-items-center gap-5'>
            <div className="d-flex justify-content-left align-items-center flex-column">

              <TextCom color={'#D4AF37'} size={23}>298 K</TextCom>
              <TextCom color={'#D4AF37'} size={16}>Friend</TextCom>
            </div>
            <div className="d-flex justify-content-left align-items-center flex-column">
              <TextCom color={'#D4AF37'} size={23}>100</TextCom>
              <TextCom color={'#D4AF37'} size={16}>Posts</TextCom>
            </div>
            <div className="d-flex justify-content-left align-items-center flex-column">
              <TextCom color={'#D4AF37'} size={23}>20</TextCom>
              <TextCom color={'#D4AF37'} size={16}>Shop Posts</TextCom>
            </div>
          </div>
          <div className='d-flex justify-content-center align-items-center gap-3'>
            <Link to={'/profile/fitness'}>
              <ButtonCom icon={<CgGym size={25} />} className='p-1'>Fitness</ButtonCom>
            </Link>
            <Link to={'/profile'}>
              <ButtonCom icon={<BiWorld size={25} />} className='p-1'>Social</ButtonCom>
            </Link>
            <Link>
              <ButtonCom icon={<IoCartOutline size={25} />} className='p-1'>&nbsp;&nbsp;Shop&nbsp;&nbsp;</ButtonCom>
            </Link>
          </div>
        </div>
      </div>

      <div className="container-fluid px-0">
        <div className="row">
          <div className="col-md-6">
            <div className="your-body-measurement">
              <div className="d-flex justify-content-between align-items-center">
                <TextCom color='#D4AF37' size={20} className={'mb-3'}>Your Body Measurements</TextCom>
                <HiPencil fill='#D4AF37' size={20} />
              </div>
              <div className="container-fluid px-0">
                <div className="row">

                  {
                    CheckMediaWidth()
                      ? null
                      :
                      <div className="col-md-3"></div>
                  }
                  <div className={`${CheckMediaWidth() ? "" : 'col-md-6'}`}>
                    <div className="cu-display">
                      <TextCom color='#D4AF37'>Age :</TextCom>
                      <TextCom color='#D4AF37'>17</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color='#D4AF37'>Height :</TextCom>
                      <TextCom color='#D4AF37'>5 ft 10 in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color='#D4AF37'>Weight :</TextCom>
                      <TextCom color='#D4AF37'>180 lb</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color='#D4AF37'>Neck :</TextCom>
                      <TextCom color='#D4AF37'>in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color='#D4AF37'>Calf :</TextCom>
                      <TextCom color='#D4AF37'>in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color='#D4AF37'>Wrist :</TextCom>
                      <TextCom color='#D4AF37'>in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color='#D4AF37'>Waist :</TextCom>
                      <TextCom color='#D4AF37'>in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color='#D4AF37'>Chest :</TextCom>
                      <TextCom color='#D4AF37'>in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color='#D4AF37'>Hip :</TextCom>
                      <TextCom color='#D4AF37'>in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color='#D4AF37'>Shoulders :</TextCom>
                      <TextCom color='#D4AF37'>in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color='#D4AF37'>Arm :</TextCom>
                      <TextCom color='#D4AF37'>in</TextCom>
                    </div>
                    <div className="cu-display">
                      <TextCom color='#D4AF37'>Thigh :</TextCom>
                      <TextCom color='#D4AF37'>in</TextCom>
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
                    <TextCom color={'#D4AF37'} align={'center'} className={'mb-3'} size={23}>Your BMI</TextCom>
                    <img src={bmiImage} alt="" className="img-fluid w-100" />
                    <div className="straightline" />
                    <TextCom color={'#D4AF37'} className={'bmi-text'}>Your BMI is normal</TextCom>
                  </div>
                </div>
                <div className="col-md-12">
                  <div className="training-center-info">
                    <section className="training-center-info">
                      <TextCom color={'#D4AF37'} align={'center'} className={'mb-3'} size={20}>Training Center Info</TextCom>

                      <div className="container-fluid">
                        <div className="row">
                          <div className="col-md-6">
                            <TextCom color={'#D4AF37'} className={'mb-4'}>Member Type :</TextCom>
                            <TextCom color={'#D4AF37'} className={'mb-4'}>Expired Date:</TextCom>
                            <TextCom color={'#D4AF37'} className={'mb-4'}>Workout Type :</TextCom>
                            <TextCom color={'#D4AF37'} className={'mb-4'}>Level :</TextCom>

                          </div>
                          <div className="col-md-6">
                            <div className="d-flex justify-content-left align-items-center gap-2 mb-2">
                              <TextCom color={'#D4AF37'}>Diamond</TextCom>
                              <GiCutDiamond fill="#b9f2ff" />
                              <AiOutlineQuestionCircle fill="#D4AF37" />
                            </div>
                            <TextCom color={'#D4AF37'} className={'mb-4'}>27.11.2023</TextCom>
                            <TextCom color={'#D4AF37'} className={'mb-4'}>Weight Loss</TextCom>
                            <TextCom color={'#D4AF37'} className={'mb-4'}>Professional</TextCom>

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
          <TextCom color={'#D4AF37'} size={20} className={'fw-bold'}>Your Weight History</TextCom>
          <Dropdown>
            <MenuButton className="TriggerButtonSimple">2023 <FaChevronDown /></MenuButton>

            <Menu
              className="CustomMenuSimple"
              slotProps={{
                listbox: { className: 'CustomMenuSimple--listbox' },
              }}
            >
              <MenuItem
                className="CustomMenuSimple--item"
                onClick={createHandleMenuClick('2022')}
              >
                2022
              </MenuItem>
              <MenuItem
                className="CustomMenuSimple--item"
                onClick={createHandleMenuClick('2021')}
              >
                2021
              </MenuItem>
              <MenuItem
                className="CustomMenuSimple--item"
                onClick={createHandleMenuClick('2020')}
              >
                2020
              </MenuItem>
            </Menu>
            <Styles />
          </Dropdown>
        </div>
        <div className="d-flex justify-content-center align-items-center">
          <BarChart
            series={[{ data: [180, 150, 100, 120, 100, 130, 140, 170, 190, 200, 130, 120], color: '#D4AF37', label: 'Your Weight Per Month' }]}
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
                  color: '#fff',
                  fill: '#fff !important'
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
                  <ButtonCom className='px-3 py-2' >Last 7 days</ButtonCom>
                </div>
                <div className="d-flex justify-content-start align-items-center gap-3 mb-3">
                  <TextCom color={'#D4AF37'}>From :</TextCom>
                  <DatePicker selected={startDate} onChange={(date) => setStartDate(date)} />
                  <TextCom color={'#D4AF37'}>To :</TextCom>
                  <DatePicker selected={endDate} onChange={(date) => setEndDate(date)} />
                  <ButtonCom className='px-2 py-1'>Filter</ButtonCom>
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
                    <TextCom> - </TextCom>
                  </div>

                  <div className="d-flex justify-content-start align-items-center gap-3 mb-3">
                    <TextCom>Total Calories Burnt:</TextCom>
                    <TextCom> - </TextCom>
                  </div>
                </div>
              </div>
            }
            {
              section === 'meal' &&
              <>
                <div className="d-flex justify-content-start align-items-center gap-3 mb-3">
                  <ButtonCom className='px-3 py-2' >Today</ButtonCom>
                  <ButtonCom className='px-3 py-2' >Last 7 days</ButtonCom>
                </div>
                <div className="d-flex justify-content-start align-items-center gap-3 mb-3">
                  <TextCom color={'#D4AF37'}>From :</TextCom>
                  <DatePicker selected={startDate} onChange={(date) => setStartDate(date)} />
                  <TextCom color={'#D4AF37'}>To :</TextCom>
                  <DatePicker selected={endDate} onChange={(date) => setEndDate(date)} />
                  <ButtonCom className='px-2 py-1'>Filter</ButtonCom>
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
                        {rows
                          .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                          .map((row) => {
                            return (
                              <StyledTableRow hover role="checkbox" tabIndex={-1} key={row.code}>
                                {columns.map((column) => {
                                  const value = row[column.id];
                                  return (
                                    <StyledTableCell key={column.id} align={column.align}>
                                      {column.format && typeof value === 'number'
                                        ? column.format(value)
                                        : value}
                                    </StyledTableCell>
                                  );
                                })}
                              </StyledTableRow>
                            );
                          })}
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
                  <TextCom color='#D4AF37'>You Drunk 0/3000 ML of Your Daily Mission.</TextCom>

                </div>
              </>
            }
          </div>

        </div>
      </div>
    </StyledProfileFitness>
  )
}


const cyan = {
  50: '#D4AF37',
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
      background: ${'#D4AF37'};
      border: 1px solid ${'#D4AF37'};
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
      background-color: '#D4AF37';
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
      background: ${'#D4AF37'};
      border: 1px solid ${'#D4AF37'};
      color: ${grey[900]};
      box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
    
      &:hover {
        background: ${'#b89936'};
        border-color: ${grey[300]};
      }
    
      &:active {
        background: ${'#D4AF37'};
      }
    
    }


    .CustomMenuSimple {
      z-index: 1;
    }
    `}</style>
  );
}

export { ProfileFitness }