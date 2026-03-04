import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAnswer } from "../../Services/answerServices";
import { getListQuestion } from "../../Services/questionServices";
import "./Result.css";
function Result() {
    const params = useParams();
    const [dataResult, setDataResult] = useState([]);

    useEffect(() => {
        const fetchApi = async () => {
            const dataAnswer = await getAnswer(params.id)
            const dataQuestion = await getListQuestion(dataAnswer.topicId);
            console.log(dataAnswer);
            console.log(dataQuestion);

            let resultFinal = [];
            for(let i = 0; i < dataQuestion.length; i++) {
                resultFinal.push({
                    ...dataQuestion[i],
                    ...dataAnswer.answers.find(item => String(item.questionId) === String(dataQuestion[i].id))
                });
            }
            setDataResult(resultFinal);
        }
        fetchApi();
    },[])
    return (
        <>
         <h1>Kết quả: </h1>

         <div className="result__list">
            {dataResult.map((item,index) => (
                <div className="result__item" key={item.id}>
                        <p>
                            Câu {index + 1}: {item.question}

                            {item.correctAnswer === item.answer ? (
                                <span className="result__tag result__tag--true">Đúng</span>
                            ) : (
                                <span className="result__tag result__tag--false">Sai</span>
                            )}
                        </p>
                        {item.answers.map((itemAns, indexAns) => {
                            let className = "";
                            let checked = false;

                            if(item.answer === indexAns) {
                                checked = true;
                                className = "result__item--selected";
                            }

                            if(item.correctAnswer === indexAns) {
                                className += " result__item--result";
                            }

                            return (
                                <div className="result__answer" key={indexAns}>
                                <input type="radio" checked={checked} disabled/>
                                <label className={className}>{itemAns}</label>
                            </div>
                            )
                        })}
                </div>
            ))}
         </div>
        </>
    )
}
export default Result;