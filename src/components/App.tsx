// libraries
import type { FC } from 'react';
// components
import FilterForm from 'components/FilterForm';
import Pagination from 'components/shared/Pagination';
import Table from 'components/Table';
// constants
import { INITIAL_FILTERS } from 'constants/filters';
// hooks
import { useTable } from 'hooks/useTable';

const App: FC = () => {
  const {
    data,
    sortConfig,
    currentPage,
    totalPages,
    pageSize,
    handleSort,
    handlePageChange,
    handlePageSizeChange,
    handleFilterSubmit,
    handleFilterReset,
  } = useTable();

  return (
    <div className="container">
      <div className="wrapper">
        {data.length > 0
          ? (
            <>
              <Table
                data={data}
                onSort={handleSort}
                sortConfig={sortConfig}
              />
              <Pagination
                currentPage={currentPage}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                pageSize={pageSize}
                totalPages={totalPages}
              />
            </>
          )
          : (
            <p>По текущим фильтрам нет данных.</p>
          )}
      </div>
      <FilterForm
        initialValues={INITIAL_FILTERS}
        onReset={handleFilterReset}
        onSubmit={handleFilterSubmit}
      />
    </div>
  );
};

export default App;
