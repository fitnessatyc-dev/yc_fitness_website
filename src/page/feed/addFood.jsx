import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import styled from 'styled-components';
import { AiOutlineSearch, AiOutlineHome, AiOutlineQuestionCircle, AiOutlineShoppingCart } from "react-icons/ai"
import { FaRegSave } from "react-icons/fa";
import { StyledAddFood } from "../../theme"
import { PageHeader, TextCom, ButtonCom, FoodBox } from "../../component"
import TrackFood from '../../../assets/trackfood.svg'
import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react"
import { useDispatch, useSelector } from 'react-redux';
import { getDailyMealInfo, getMealInformation, setCreatePersonalMeal } from '../../store';
import { cutString, formatDate } from '../../utils';

const columns = [
  { id: 'no', label: 'No' },
  { id: 'name', label: 'Name', minWidth: 170 },
  { id: 'cal', label: 'Cals' },
  { id: 'carb', label: 'Carbs' },
  { id: 'protein', label: 'Proteins' },
  { id: 'fat', label: 'Fats' },
  { id: 'serving', label: 'Serving' },
  { id: 'func', lable: "" }
  // {
  //   id: 'population',
  //   label: 'Population',
  //   minWidth: 170,
  //   align: 'right',
  //   format: (value) => value.toLocaleString('en-US'),
  // }
];
const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  maxHeight: 400,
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

const Addfood = () => {
  const userData = useSelector((state) => state.auth.user_data);
  const dispatch = useDispatch()
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [getAllData, setAllData] = useState([])
  const [chooseData, setChooseData] = useState([])
  const [dailyEaten, setDailyEaten] = useState([])
  const [finalCalories, setCaloreis] = useState(0);
  const [finalCarb, setCarb] = useState(0);
  const [finalProtein, setProtein] = useState(0);
  const [finalFat, setFat] = useState(0);

  const CallApi = async () => {
    const result = await dispatch(getMealInformation());
    const resDailyEaten = await dispatch(getDailyMealInfo(formatDate()))

    setDailyEaten(resDailyEaten.payload.data.results)
    console.log(result, 'res');
    setAllData(result.payload.data.results)
  }

  useLayoutEffect(() => {
    let cal = 0;
    let carb = 0;
    let protein = 0;
    let fat = 0;

    dailyEaten.map((item, idx) => {
      cal += item.count * item.meal_id.cal;
      carb += item.count * item.meal_id.carb;
      protein += item.count * item.meal_id.protein;
      fat += item.count * item.meal_id.fat;
    })
    console.log('dail', protein)
    chooseData.map((item, idx) => {
      cal += item.quantity * item.cal;
      carb += item.quantity * item.carb;
      protein += item.quantity * item.protein;
      fat += item.quantity * item.fat;
    })
    setCaloreis(cal)
    setCarb(carb)
    setProtein(protein)
    setFat(fat)
  }, [dailyEaten, chooseData])
  useEffect(() => {
    CallApi()
    const HeightCal = () => {
      const trackfoodHeight = document.querySelector('.trackfood')
      const LogEverything = document.querySelector('.log-everything')
      const TheList = document.querySelector('.the-list')
      const Maintable = document.querySelector('.main-table')
      const AddFoodPage = document.querySelector('.AddFoodPage')
      if (trackfoodHeight) {
        LogEverything.style.height = trackfoodHeight?.clientHeight + 'px'
        TheList.style.height = trackfoodHeight?.clientHeight - 90 + 'px'
        if (AddFoodPage.clientHeight > 700) {
          Maintable.style.height = AddFoodPage.clientHeight - trackfoodHeight?.clientHeight + 'px'
        } else {
          Maintable.style.height = 'auto'

        }
      }
      console.log('done')
    }
    const RunCode = setInterval(HeightCal, 300)
    window.addEventListener('load', HeightCal())
    setTimeout(() => {
      clearInterval(RunCode)
    }, 1000)
    return () => {
      // clearInterval(RunCode)
      window.removeEventListener('load', HeightCal())
      // window.removeEventListener('load', clearInterval(RunCode))
    }

  }, [])

  const quantityButton = (val, index) => {
    let qty = chooseData[index].quantity;
    const addFunc = (from) => {

      const calculate = from === 'plus' ? chooseData[index].quantity + 1 : chooseData[index].quantity - 1;
      chooseData[index].quantity = calculate >= 1 ? calculate : 1;
      qty = chooseData[index].quantity
      setChooseData([...chooseData])
    }
    return (
      <div className='d-flex quantityButton justify-content-center align-items-center gap-2'>
        <ButtonCom bgColor='transparent' className='bd-r' onClick={() => addFunc('minus')}> - </ButtonCom>
        <TextCom>{qty}</TextCom>
        <ButtonCom bgColor='transparent' className='bd-l' onClick={() => addFunc('plus')}> + </ButtonCom>
      </div>
    )
  }
  const deleteButton = (index, row) => {
    const data = chooseData.filter((item, i) => i !== index);

    setAllData([...getAllData, row])
    setChooseData([...data])

  }
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  const chooseDatafunc = (item, index) => {
    let obj = [];
    getAllData.map((ext) => {
      if (ext.id !== item.id) {
        obj.push(ext);
      }
    })
    const newData = { ...item, quantity: 1 }
    setAllData(obj);
    setChooseData([...chooseData, newData])
    // console.log(chooseData, 'chooseData');
  }

  const FoodSave = async () => {
    console.log(chooseData, 'chooseData');
    let meal_info_line = []

    chooseData.map((item) => {
      meal_info_line.push({
        meal_id: item.id,
        count: item.quantity
      })
    })
    let obj = { partner_id: userData.partner_id, meal_info_line }

    const res = await dispatch(setCreatePersonalMeal(obj))
    CallApi()
    setChooseData([])
  }

  return (
    <StyledAddFood className="container-fluid AddFoodPage">
      <div className="row">
        <div className="col-md-8 p-0">
          <div className="trackfood">
            <PageHeader header={'Track Food'} />
            <div className="d-flex justify-content-center align-items-center w-100 my-5 position-relative">
              <img src={TrackFood} alt="" className="img-fluid" />
              <div className="d-flex justify-content-center align-items-center flex-column gap-2 main-calc-calories">
                <TextCom color={'#D4AF37'} size={24}>{finalCalories}</TextCom>
                <TextCom color={'#D4AF37'} size={18}>of 2500 calories</TextCom>
              </div>
            </div>
            <div className="container-fluid">

              <div className="d-flex justify-content-between align-items-center">
                <div className="d-flex justify-content-center align-items-center flex-column carbs">
                  <TextCom color={'#D4AF37'} size={20}>Carbs</TextCom>
                  <div className="baseline">
                    <div className="animation-line"></div>
                  </div>
                  <TextCom color={'#D4AF37'}>{finalCarb} g</TextCom>
                </div>
                <div className="d-flex justify-content-center align-items-center flex-column protein">
                  <TextCom color={'#D4AF37'} size={20}>Protein</TextCom>
                  <div className="baseline">
                    <div className="animation-line"></div>
                  </div>
                  <TextCom color={'#D4AF37'}>{finalProtein}g</TextCom>
                </div>
                <div className="d-flex justify-content-center align-items-center flex-column fats">
                  <TextCom color={'#D4AF37'} size={20}>Fats</TextCom>
                  <div className="baseline">
                    <div className="animation-line"></div>
                  </div>
                  <TextCom color={'#D4AF37'}>{finalFat}g</TextCom>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4 pr-0">
          <div className="log-everything">
            <TextCom color={'#D4AF37'} size={18} className={'mb-3'}>Log Everything you eat today</TextCom>
            <div className="the-list">
              <div className="search">
                <input
                  type="text"
                  name="search"
                  id="search"
                  placeholder="Search"
                />
                <ButtonCom icon={<AiOutlineSearch fill="" size={30} />} className={'transparent'} />
              </div>
              {
                getAllData.map((item, index) => (
                  <FoodBox item={item} itx={index} submitBtn={chooseDatafunc} key={index} />
                ))
              }
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="main-table mt-2">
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
                        <StyledTableCell>
                          Eated
                          {/* <ButtonCom bgColor='transparent' className='bd-r deleteButton' onClick={() => deleteButton(index, row)}> Delete </ButtonCom> */}
                        </StyledTableCell>
                        {/* );
                      })} */}
                      </StyledTableRow>
                    ))
                  }
                  {chooseData.length > 0 && chooseData
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((row, index) => {
                      return (
                        <StyledTableRow hover role="checkbox" tabIndex={-1} key={row.code}>
                          {/* {columns.map((column) => {
                            const value = row[column.id];
                            return ( */}
                          <StyledTableCell>
                            {index + 1}
                          </StyledTableCell>
                          <StyledTableCell>
                            {row.name}
                          </StyledTableCell>
                          <StyledTableCell>
                            {cutString(row.cal * row.quantity ?? 1, 4)}
                          </StyledTableCell>
                          <StyledTableCell>
                            {cutString(row.carb * row.quantity ?? 1, 4)}
                          </StyledTableCell>
                          <StyledTableCell>
                            {cutString(row.protein * row.quantity ?? 1, 4)}
                          </StyledTableCell>
                          <StyledTableCell>
                            {cutString(row.fat * row.quantity ?? 1, 4)}
                          </StyledTableCell>
                          <StyledTableCell>
                            {quantityButton(row.quantity ?? 1, index)}
                          </StyledTableCell>
                          <StyledTableCell>
                            <ButtonCom bgColor='transparent' className='bd-r deleteButton' onClick={() => deleteButton(index, row)}> Delete </ButtonCom>
                          </StyledTableCell>
                          {/* );
                          })} */}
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
          <div className="d-flex justify-content-end align-items-center">
            <ButtonCom className='saveButton' onClick={() => FoodSave()}>
              <FaRegSave />
              <TextCom >Save</TextCom>
            </ButtonCom>
          </div>
        </div>
      </div>
    </StyledAddFood>
  )
}
export { Addfood }