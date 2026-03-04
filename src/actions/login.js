export const checkLogin = (status) => {
    return {
        type: "CHECKLOGIN",
        status: status
    };
}