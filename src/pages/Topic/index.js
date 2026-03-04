import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getListTopic } from "../../Services/topicServices";

function Topic() {
    const [topics, setTopics] = useState([]);

    useEffect(() => {
        const fetchApi = async () => {
            const respone = await getListTopic();
            setTopics(respone);
        }
        fetchApi();
    },[]);
    return (
        <>
         <h2>Danh sách chủ đề</h2>

         {topics.length > 0 && (
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>tên chủ đề</th>
                        <th>ID</th>
                    </tr>
                </thead>

                <tbody>
                    {topics.map(item => (
                      <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td>
                            <Link to={"/quiz/" + item.id}>Làm bài</Link>
                        </td>
                      </tr>
                    ))}
                    
                </tbody>
            </table>
         )}
        
        </>
    )
}
export default Topic;