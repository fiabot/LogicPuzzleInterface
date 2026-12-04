// Script.js
import { useState } from "react";
import Cell from "./Cell";

let SubGrid = ({ puzzle, setPuzzle, row, col, numRows, numCols, topCat = null, leftCat = null, select = "*" }) => {

    // displayGrid.push(<div style={{ gridRow: displayRowIdx, gridColumn: displayColIdx }}><span className="leftCategoryText">{leftCategories[row]}</span></div>)

    let [mousedown, setMouseDown] = useState(false)

    let displayGrid = [];
    let displayRowIdx = 1;

    if (topCat != null) {
        let displayColIdx = 1;
        if (leftCat != null) {
            displayColIdx = 3; // Shift for left category header and entities.
        }
        let maxColumn = topCat.entities.length + displayColIdx;
        let headerColumn = `${displayColIdx} / ${maxColumn}`
        displayGrid.push(<div className="topCategoryText" style={{ gridRow: displayRowIdx, gridColumn: headerColumn }} key="-2,0">{topCat.name}</div>)
        displayRowIdx++;
        for (const [i, entity] of topCat.entities.entries()) {
            displayGrid.push(<div key={"-1," + i} className="topEntityText" style={{ gridRow: displayRowIdx, gridColumn: displayColIdx }}>{entity}</div>);
            displayColIdx++;
        }
        displayRowIdx++;
    }

    if (leftCat != null) {
        let displayColIdx = 1;
        let maxRow = leftCat.entities.length + displayRowIdx;
        let headerRow = `${displayRowIdx} / ${maxRow}`
        displayGrid.push(<div className="leftCategoryText" style={{ gridRow: headerRow, gridColumn: displayColIdx }} key="0,-2">{leftCat.name}</div>)
    }

    for (let i = 0; i < numRows; i++) {
        let displayColIdx = 1;
        if (leftCat != null) {
            displayColIdx++; // Shift for left category header
            displayGrid.push(<div className="leftEntityText" style={{ gridRow: displayRowIdx, gridColumn: displayColIdx }} key={i + ",-1"}>{leftCat.entities[i]}</div>)
            displayColIdx++;
        }

        for (let j = 0; j < numCols; j++) {
            displayGrid.push(
                <div className="cellContainer" style={{ gridRow: displayRowIdx, gridColumn: displayColIdx }} key={`${i}, ${j}`}>
                    <Cell puzzle={puzzle} setPuzzle={setPuzzle} subGridRow={row} subGridCol={col} row={i} col={j} mousedown={mousedown} select={select} />
                </div>
            );
            displayColIdx++;
        }

        displayRowIdx++
    }

    return (
        <div className="subgrid" onMouseDown={() => setMouseDown(true)} onMouseUp={() => setMouseDown(false)} onMouseLeave={() => setMouseDown(false)}>
            <div className="subgrid">
                {displayGrid}
            </div>
        </div>);


}

export default SubGrid;