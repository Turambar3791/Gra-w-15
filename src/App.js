import logo from './logo.svg';
import './App.css';
import {useEffect, useState} from "react";

function App() {
    const [kwadraciki, setKwadraciki] = useState([
        ['hk1.jpg', 'hk2.jpg', 'hk3.jpg', 'hk4.jpg'],
        ['hk5.jpg', 'hk6.jpg', 'hk7.jpg', 'hk8.jpg'],
        ['hk9.jpg', 'hk10.jpg', 'hk11.jpg', 'hk12.jpg'],
        ['hk13.jpg', 'hk14.jpg', 'hk15.jpg', 0]
    ]);
    const [wygranyUklad, setWygranyUklad] = useState([
        ['hk1.jpg', 'hk2.jpg', 'hk3.jpg', 'hk4.jpg'],
        ['hk5.jpg', 'hk6.jpg', 'hk7.jpg', 'hk8.jpg'],
        ['hk9.jpg', 'hk10.jpg', 'hk11.jpg', 'hk12.jpg'],
        ['hk13.jpg', 'hk14.jpg', 'hk15.jpg', 0]
    ]);
    const [wygrana, setWygrana] = useState(false);

    useEffect(() => {
        let temp = true;
        for (let i = 0; i < kwadraciki.length; i++) {
            for (let j = 0; j < kwadraciki.length; j++) {
                if (kwadraciki[i][j] !== wygranyUklad[i][j]) {
                    temp = false;
                }
            }
        }
        if (temp) setWygrana(true);
        else setWygrana(false);
    }, [kwadraciki])

    const shuffle = () => {
        for (let i = 0; i < 10000; i++) {
            let j = Math.floor(Math.random() * 4);
            let k = Math.floor(Math.random() * 4);
            swap(j, k);
        }
    }

    const swap = (x, y) => {
        let temp = kwadraciki;
        if ((x-1) <= 3 && (x-1) >= 0 && y >= 0 && y <= 3) {
            if (temp[x-1][y] === 0) {
                let temp2 = temp[x-1][y];
                temp[x-1][y] = temp[x][y];
                temp[x][y] = temp2;
            }
        }
        if ((x+1) <= 3 && (x+1) >= 0 && y >= 0 && y <= 3) {
            if (temp[x+1][y] === 0) {
                let temp2 = temp[x+1][y];
                temp[x+1][y] = temp[x][y];
                temp[x][y] = temp2;
            }
        }
        if (x >= 0 && x <= 3 && (y-1) >= 0 && (y-1) <= 3) {
            if (temp[x][y-1] === 0) {
                let temp2 = temp[x][y-1];
                temp[x][y-1] = temp[x][y]
                temp[x][y] = temp2;
            }
        }
        if (x >= 0 && x <= 3 && (y+1) >= 0 && (y+1) <= 3) {
            if (temp[x][y+1] === 0){
                let temp2 = temp[x][y+1];
                temp[x][y+1] = temp[x][y];
                temp[x][y] = temp2;
            }
        }
        setKwadraciki(temp.slice(0));
    }

    return (
        <div id={"mainDiv"}>
            <button id={'newGame'} onClick={() => shuffle()}>Nowa gra</button><br/>
            {!wygrana ?
            <table>
            {kwadraciki.map((item, index) => (
                <tr key={index}>
                    {item.map((item2, index2) =>(
                        <td key={index2}>
                            {item2 === 0 ? null : <img onClick={() => swap(index, index2)} src={item2}/>}
                        </td>
                    ))}
                </tr>
            ))}
            </table>
            : <img id={'mainImg'} src={'hollowknight.jpg'}/>}
        </div>
    );
}

export default App;
