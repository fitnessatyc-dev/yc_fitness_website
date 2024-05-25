import { StyledMessageToast } from "../theme";

const Message = ({ notification }) => {
    return (
        <>
        <StyledMessageToast>
            <div id="notificationHeader">
                {/* image is optional */}
                {notification.image && (
                    <div id="imageContainer">
                        <img src={notification.image} width={100} />
                    </div>
                )}
                <span>{notification.title}</span>
            </div>
            <div id="notificationBody">{notification.body}</div>
        </StyledMessageToast>
        </>
    );
};

export default Message;