import * as React from "react";

const DatedList = ( { data, parentClass, listItemClass, anchorName, header } ) => {
  return (
    <div className={parentClass}>
      <h1><a id={anchorName}>{header}</a></h1>
      <ul>
        {data.map(
          item => (
            <li className={listItemClass}>
              <span className="date">{item.date}:</span>
              <a className="link" href={item.url} rel="noreferrer" target="_blank">{item.value}</a>
            </li>
          )
        )}
      </ul>
    </div>
  );
}

export default DatedList;