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
import { useEffect, useLayoutEffect, useMemo, useState } from "react"

const columns = [
  { id: 'no', label: 'No' },
  { id: 'name', label: 'Name', minWidth: 170 },
  { id: 'cal', label: 'Cals' },
  { id: 'carb', label: 'Carbs' },
  { id: 'protein', label: 'Protiens' },
  { id: 'fat', label: 'Fats' },
  { id: 'serving', label: 'Serving' },
  {id:'func',lable:""}
  // {
  //   id: 'population',
  //   label: 'Population',
  //   minWidth: 170,
  //   align: 'right',
  //   format: (value) => value.toLocaleString('en-US'),
  // }
];
const StyledTableContainer = styled(TableContainer)(({theme})=>({
  maxHeight: 200,
  border:'1px solid',
  borderRadius:'6px', 
  borderColor:'#D4AF37',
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
    '&:hover':{
      backgroundColor:'#D4AF37 !important',
    },
  },
  '&:hover':{
    backgroundColor:'inherit !important',
  },
  '&:nth-of-type(even)': {
    backgroundColor: '#BA9930',
    '&:hover':{
    backgroundColor:'#BA9930 !important',
  },
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

const Addfood = () => {
  const [ismounted, setisMount] = useState(false)
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  useEffect(() => {
    const HeightCal = () => {
      const trackfoodHeight = document.querySelector('.trackfood')
      const LogEverything = document.querySelector('.log-everything')
      const TheList = document.querySelector('.the-list')
      const Maintable = document.querySelector('.main-table')
      const AddFoodPage = document.querySelector('.AddFoodPage')
      LogEverything.style.height = trackfoodHeight.clientHeight + 'px'
      TheList.style.height = trackfoodHeight.clientHeight - 90 + 'px'
      if( AddFoodPage.clientHeight >700){
        Maintable.style.height = AddFoodPage.clientHeight - trackfoodHeight.clientHeight +'px'
      }else{
        Maintable.style.height = 'auto'

      }

      console.log('done')
      // setisMount((prev) => !prev)
    }
    const RunCode = setInterval(HeightCal, 300)
    window.addEventListener('load', HeightCal())
    setTimeout(()=>{
      clearInterval(RunCode)
    },1000)
    return () => {
      // clearInterval(RunCode)
      window.removeEventListener('load', HeightCal())
      // window.removeEventListener('load', clearInterval(RunCode))
    }

  }, [])
  const CheckHeight = useMemo(() => {
    console.log('chekHeight');
    window.addEventListener('resize', () => {
      const trackfoodHeight = document.querySelector('.trackfood')
      const LogEverything = document.querySelector('.log-everything')
      const TheList = document.querySelector('.the-list')
      const Maintable = document.querySelector('.main-table')
      const AddFoodPage = document.querySelector('.AddFoodPage')
      LogEverything.style.height = trackfoodHeight.clientHeight + 'px'
      TheList.style.height = trackfoodHeight.clientHeight - 90 + 'px'
      if( AddFoodPage.clientHeight >800){
        Maintable.style.height = AddFoodPage.clientHeight - trackfoodHeight.clientHeight +'px'
      }else{
        Maintable.style.height = 'auto'

      }
    })
  }, [ismounted])

  function createData(no,name, cal, carb, protein,fat,serving,func) {
    return { no,name, cal, carb, protein,fat,serving,func };
  }
  const quantityButton = ()=>{
    return(
      <div className='d-flex quantityButton justify-content-center align-items-center gap-2'>
        <ButtonCom bgColor='transparent' className='bd-r'> - </ButtonCom>
        <TextCom>2</TextCom>
        <ButtonCom bgColor='transparent' className='bd-l'> + </ButtonCom>
      </div>
    )
  }
  const deleteButton = ()=>{
    return(
      <ButtonCom bgColor='transparent' className='bd-r deleteButton'> Delete </ButtonCom>
      
    )
  }
  const rows = [
    createData(1,'A bowl of Rice', '300', '200', '80','40',quantityButton(),deleteButton()),
    createData(2,'A bowl of Rice', '300', '200', '80','40',quantityButton(),deleteButton()),
    createData(3,'A bowl of Rice', '300', '200', '80','40',quantityButton(),deleteButton()),
    createData(1,'A bowl of Rice', '300', '200', '80','40',quantityButton(),deleteButton()),
    createData(2,'A bowl of Rice', '300', '200', '80','40',quantityButton(),deleteButton()),
    createData(3,'A bowl of Rice', '300', '200', '80','40',quantityButton(),deleteButton()),
    createData(1,'A bowl of Rice', '300', '200', '80','40',quantityButton(),deleteButton()),
    createData(2,'A bowl of Rice', '300', '200', '80','40',quantityButton(),deleteButton()),
    createData(3,'A bowl of Rice', '300', '200', '80','40',quantityButton(),deleteButton()),
    createData(1,'A bowl of Rice', '300', '200', '80','40',quantityButton(),deleteButton()),
    createData(2,'A bowl of Rice', '300', '200', '80','40',quantityButton(),deleteButton()),
    createData(3,'A bowl of Rice', '300', '200', '80','40',quantityButton(),deleteButton()),
    
  ];
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  return (
    <StyledAddFood className="container-fluid AddFoodPage">
      <div className="row">
        <div className="col-md-8 p-0">
          <div className="trackfood">
            <PageHeader header={'Track Food'} />
            <div className="d-flex justify-content-center align-items-center w-100 my-5 position-relative">
              <img src={TrackFood} alt="" className="img-fluid" />
              <div className="d-flex justify-content-center align-items-center flex-column gap-2 main-calc-calories">
                <TextCom color={'#D4AF37'} size={24}>1000</TextCom>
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
                  <TextCom color={'#D4AF37'}>525g</TextCom>
                </div>
                <div className="d-flex justify-content-center align-items-center flex-column protein">
                  <TextCom color={'#D4AF37'} size={20}>Protein</TextCom>
                  <div className="baseline">
                    <div className="animation-line"></div>
                  </div>
                  <TextCom color={'#D4AF37'}>25g</TextCom>
                </div>
                <div className="d-flex justify-content-center align-items-center flex-column fats">
                  <TextCom color={'#D4AF37'} size={20}>Fats</TextCom>
                  <div className="baseline">
                    <div className="animation-line"></div>
                  </div>
                  <TextCom color={'#D4AF37'}>300g</TextCom>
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
              <FoodBox />
              <FoodBox />
              <FoodBox />
              <FoodBox />
            </div>
          </div>
        </div>
      </div>
      <div className="row">
      <div className="main-table mt-2">
            <Paper sx={{ width: '100%', overflow: 'hidden'}}>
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
            <div className="d-flex justify-content-end align-items-center">
            <ButtonCom className='saveButton'>
            <FaRegSave />
            <TextCom>Save</TextCom>
            </ButtonCom>
            </div>
          </div>
      </div>
    </StyledAddFood>
  )
}
export { Addfood }