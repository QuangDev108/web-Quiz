import { get} from "../untils/request";
import {getCookie} from "../helper/cookie"

export const getAnswersByUserId = async () => {
    const userId = getCookie("id");
    console.log("userId từ cookie:", userId);
    const result = await get(`answers?userId=${userId}`);
    return result;
};

export const getAnswer = async (id) => {
    const result = await get(`answers/${id}`);
    return result;
};