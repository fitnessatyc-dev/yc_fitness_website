import { onMessage } from "firebase/messaging";
// import { messaging } from "../firebase/firebaseConfig";
import { toast, ToastContainer } from "react-toastify";
import Message from "./messageToast";

const FirebaseToast = ()=>{


    // onMessage(messaging, (payload) => {
    //     console.log('test',payload)
    //     toast(<Message notification={payload.notification} />);
    // })
    return(
        <ToastContainer/>
    )
}

export default FirebaseToast