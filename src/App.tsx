import { useEffect, useState } from "react";
import "./App.css"

type Expense = {
  id: number;
  category: string;
  amount: number;
}

function App(){
  // APIから取得したデータを保存する場所
  // 最初はまだデータがないので、空配列 []
  const [expenses , setExpenses] = useState<Expense[]>([]);
  const [error, setError]=useState("");

  // 画面が最初に表示されたタイミングでAPIを呼ぶフック
  useEffect(()=>{
    // Spring Boot のAPIを呼び出し
    fetch("http://localhost:8080/api/expenses")
      .then((res)=>{
        if(!res.ok){
          throw new Error("APIの取得に失敗しました");
        }
        // APIから返ってきたJSONを、JavaScriptで扱えるデータに変換
        return res.json();
      })
      // 取得したデータをstateに代入
      // stateが変わるので、Reactが再描画
      .then((data: Expense[])=>{
        setExpenses(data);
      })
      .catch(()=>{
        setError("データを取得できませんでした");
      });
      // 初回表示時だけ実行
  },[]);

  return(
    <>
    <h1>家計簿一覧</h1>

    {error && <p>{error}</p>}

    <table>
      <thead>
        <tr>
          <th>カテゴリ</th>
          <th>金額</th>
        </tr>
      </thead>

      <tbody>
        {expenses.map((expense)=>(
          <tr key={expense.id}>
            <td>{expense.category}</td>
            <td>{expense.amount}円</td>
          </tr>
        ))}
      </tbody>
    </table>
    </>
  );
}

export default App;