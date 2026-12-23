import * as React from "react";

const DatedList = ( { data, emptyMessage, parentClass, listItemClass, anchorName, header } ) => {
  const emptyClass = data && data.length ? 'empty-on' : 'empty-off';
  return (
    <div className={parentClass}>
      <h1><a id={anchorName}>{header}</a></h1>
      <ul>
        <li className={emptyClass}>{emptyMessage}</li>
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