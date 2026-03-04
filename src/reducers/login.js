const loginReducer = (state = false, action) => {
    switch(action.type)
    {
        case "CHECKLOGIN":
            return action.status;
        default:
            return state;
    }
}

export default loginReducer;