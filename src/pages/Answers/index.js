import { useState, useEffect } from "react";
import {getAnswersByUserId} from "../../Services/answerServices";
import {getListTopic} from "../../Services/topicServices";
import { Link } from "react-router-dom";
function Answers() {
    const [dataAnswers, setDataAnswers] = useState([]);

    useEffect(() => {
            const fetchApi = async () => {
                const AnswersByUserId = await getAnswersByUserId();
                const topics = await getListTopic()

                let result = [];

                for(let i = 0; i < AnswersByUserId.length; i++) {
                    result.push({
                        ...topics.find(item => item.id == AnswersByUserId[i].topicId),
                        ...AnswersByUserId[i],
                    })
                }
               setDataAnswers(result.reverse());
            }
            fetchApi();
        },[]);

        console.log(dataAnswers);

    return (
        <>
          <h2>Danh sách bài đã luyện tập</h2>

          {dataAnswers.length > 0 && (
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>tên chủ đề</th>
                        <th></th>
                    </tr>
                </thead>

                <tbody>
                    {dataAnswers.map(item => (
                      <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td>
                            <Link to={"/result/" + item.id}>Xem chi tiết</Link>
                        </td>
                      </tr>
                    ))}
                    
                </tbody>
            </table>
         )}
        </>
    )
}
export default Answers;