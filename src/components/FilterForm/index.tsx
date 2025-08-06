// libraries
import type { ChangeEvent, FC } from 'react';
// components
import DateInput from 'components/shared/DateInput';
import MultiSelectDropdown from 'components/shared/MultiSelectDropdown';
import RadioGroup from 'components/shared/RadioGroup';
import TextInput from 'components/shared/TextInput';
// constants
import {
  CATEGORY_OPTIONS,
  INITIAL_FILTERS,
  STATUS_OPTIONS,
} from 'constants/filters';
// types
import type { Status } from 'types/data';
import type { Filters } from 'types/filter';

import { Form, Formik } from 'formik';

type FilterFormProps = {
  initialValues: Filters;
  onSubmit: (values: Filters) => void;
  onReset: () => void;
};

const FilterForm: FC<FilterFormProps> = ({
  initialValues,
  onSubmit,
  onReset,
}) => {
  const statusToRadioValue = (status: Status[]): Status | 'all' => {
    if (status.length === 2) {
      return 'all';
    }

    return status[0];
  };

  const handleCheckboxChange = (
    e: ChangeEvent<HTMLInputElement>,
    currentValues: string[],
  ): string[] => {
    const { value, checked } = e.target;

    if (checked) {
      return [...currentValues, value];
    }

    return currentValues.filter((v) => v !== value);
  };

  return (
    <Formik
      enableReinitialize
      initialValues={{
        ...initialValues,
        statusRadio: statusToRadioValue(initialValues.status),
      }}
      onSubmit={(values) => {
        const mappedStatus: Status[] = values.statusRadio === 'all'
          ? INITIAL_FILTERS.status
          : [values.statusRadio];

        onSubmit({
          ...values,
          status: mappedStatus,
        });
      }}
    >
      {({
        resetForm, values, setFieldValue, errors, touched,
      }) => (
        <Form className="form">
          <h2 className="form-title">Фильтрация</h2>

          <TextInput
            error={errors.fullName}
            name="fullName"
            onChange={(e) => setFieldValue('fullName', e.target.value)}
            placeholder="Enter name"
            touched={touched.fullName}
            value={values.fullName}
          />

          <DateInput
            error={errors.dateRange?.from}
            label="from"
            name="dateRange.from"
            onChange={(e) => setFieldValue('dateRange.from', e.target.value)}
            touched={touched.dateRange?.from}
            value={values.dateRange.from}
          />

          <DateInput
            error={errors.dateRange?.to}
            label="to"
            name="dateRange.to"
            onChange={(e) => setFieldValue('dateRange.to', e.target.value)}
            touched={touched.dateRange?.to}
            value={values.dateRange.to}
          />

          <RadioGroup
            error={errors.statusRadio}
            name="statusRadio"
            onChange={(e) => setFieldValue('statusRadio', e.target.value)}
            options={STATUS_OPTIONS}
            touched={touched.statusRadio}
            value={values.statusRadio}
          />

          <MultiSelectDropdown
            error={typeof errors.category === 'string' ? errors.category : null}
            name="category"
            onChange={(e) => setFieldValue(
              'category',
              handleCheckboxChange(e, values.category),
            )}
            options={CATEGORY_OPTIONS}
            touched={touched.category}
            value={values.category}
          />

          <button className="form-button" type="submit">
            Применить фильтр
          </button>

          <button
            className="form-button"
            onClick={() => {
              resetForm();
              onReset();
            }}
            type="button"
          >
            Сбросить
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default FilterForm;
