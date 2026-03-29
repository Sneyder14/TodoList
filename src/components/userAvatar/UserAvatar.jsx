import Icon from "../../UI/Icon";
function UserAvatar(){
    return(
        <div className="h-8 w-8 rounded-full flex items-center justify-center bg-surface-container-highest">
            <Icon 
            name={"person"}
            className=""/>
        </div>
    )
}
export default UserAvatar;