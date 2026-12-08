type EmployeeProps = {
  surname: string;
  name: string;
  patronymic: string;
  salary: number;
};

function Employee({ surname, name, patronymic, salary }: EmployeeProps) {
  return (
    <div>
      <p>
        {surname} {name} {patronymic}
      </p>
      <p>Зарплата: {salary}</p>
    </div>
  );
}

const PrimeComponentsProps = () => {
  return (
    <div>
      <Employee
        surname="Иванов"
        name="Иван"
        patronymic="Иванович"
        salary={50000}
      />
      <Employee
        surname="Петров"
        name="Пётр"
        patronymic="Петрович"
        salary={60000}
      />
      <Employee
        surname="Сидоров"
        name="Сидор"
        patronymic="Сидорович"
        salary={70000}
      />
    </div>
  );
};

export default PrimeComponentsProps;