import styled from "styled-components";

export const StyledIncomingCall = styled.div`
.incoming-modal{
    width : 100%;
    max-width : 400px;
    background-color : ${({ theme }) =>  `${theme.primary}`};
    border-radius : 8px;
    padding : 20px;
    position : fixed;
    left : 50%;
    top : 10px;
    z-index : 40;
    transform : translateX(-50%);
    img {
        width : 80px;
        height : 80px;
        border-radius : 50%;
        object-fit : cover;
        margin : auto;
        display : block;
    }

    p{
        font-size : 25px;
        text-align : center;
        margin : 20px 0;
    }

    .call-buttons{
        display : flex;
        align-items : center;
        justify-content : center;
        gap : 10px;

        .accept {
            border : none;
            border-radius : 4px;
            background-color : green;
            width : 80px;
            padding : 8px 0;
            color : white;
        }

        .decline{
            border : none;
            border-radius : 4px;
            background-color : red;
            width : 80px;
            padding : 8px 0;
            color : white;
        }
    }
}
`