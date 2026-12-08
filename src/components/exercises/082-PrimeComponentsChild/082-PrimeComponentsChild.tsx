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

const PrimeComponentsChild = () => {
  const surname1 = 'Иванов';
  const name1 = 'Иван';
  const patronymic1 = 'Иванович';
  const salary1 = 50000;

  const surname2 = 'Петров';
  const name2 = 'Пётр';
  const patronymic2 = 'Петрович';
  const salary2 = 60000;

  const surname3 = 'Сидоров';
  const name3 = 'Сидор';
  const patronymic3 = 'Сидорович';
  const salary3 = 70000;

  return (
    <div>
      <Employee
        surname={surname1}
        name={name1}
        patronymic={patronymic1}
        salary={salary1}
      />
      <Employee
        surname={surname2}
        name={name2}
        patronymic={patronymic2}
        salary={salary2}
      />
      <Employee
        surname={surname3}
        name={name3}
        patronymic={patronymic3}
        salary={salary3}
      />
    </div>
  );
};

export default PrimeComponentsChild;