// libraries
import type { FC } from 'react';
// constants
import { TABLE_COLUMNS } from 'constants/table';
// types
import type { Data } from 'types/data';

type TableBodyProps = {
  data: Data[];
};

const TableBody: FC<TableBodyProps> = ({ data }) => (
  <tbody>
    {data.map((item) => (
      <tr key={item.id}>
        {TABLE_COLUMNS.map(({ accessor }) => (
          <td key={accessor} className={`table-data table-data-${accessor}`}>
            {item[accessor]}
          </td>
        ))}
      </tr>
    ))}
  </tbody>
);

export default TableBody;
