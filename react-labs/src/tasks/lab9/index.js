import Task21FilePickerRef from './Task21FilePickerRef';
import Task21Source from './Task21FilePickerRef.jsx?raw';
import Task22WorkoutTimer from './Task22WorkoutTimer';
import Task22Source from './Task22WorkoutTimer.jsx?raw';
import Task23ForwardRefInput from './Task23ForwardRefInput';
import Task23Source from './Task23ForwardRefInput.jsx?raw';
import Task24ImperativeForm from './Task24ImperativeForm';
import Task24Source from './Task24ImperativeForm.jsx?raw';
import Task25ToastPortal from './Task25ToastPortal';
import Task25Source from './Task25ToastPortal.jsx?raw';
import Task26ThemeContext from './Task26ThemeContext';
import Task26Source from './Task26ThemeContext.jsx?raw';
import Task27CounterReducer from './Task27CounterReducer';
import Task27Source from './Task27CounterReducer.jsx?raw';
import Task28ExerciseDone from './Task28ExerciseDone';
import Task28Source from './Task28ExerciseDone.jsx?raw';
import Task29ExerciseWrapper from './Task29ExerciseWrapper';
import Task29Source from './Task29ExerciseWrapper.jsx?raw';
import Task30ProductProps from './Task30ProductProps';
import Task30Source from './Task30ProductProps.jsx?raw';
import Task31TodosCard from './Task31TodosCard';
import Task31Source from './Task31TodosCard.jsx?raw';
import Task32BookmarkEvent from './Task32BookmarkEvent';
import Task32Source from './Task32BookmarkEvent.jsx?raw';
import Task33DiscountStateV2 from './Task33DiscountStateV2';
import Task33Source from './Task33DiscountStateV2.jsx?raw';
import Task34MessageValidation from './Task34MessageValidation';
import Task34Source from './Task34MessageValidation.jsx?raw';
import Task35CounterState from './Task35CounterState';
import Task35Source from './Task35CounterState.jsx?raw';
import Task36TodoListStyled from './Task36TodoListStyled';
import Task36Source from './Task36TodoListStyled.jsx?raw';
import Task37ConditionalAlertV2 from './Task37ConditionalAlertV2';
import Task37Source from './Task37ConditionalAlertV2.jsx?raw';

export const lab9Tasks = [
  {
    id: 21,
    group: '1. Refs & Portals (21–25)',
    title: 'File Picker useRef',
    description: 'Програмний виклик діалогу вибору зображення через filePicker.current.click().',
    Component: Task21FilePickerRef,
    source: Task21Source,
  },
  {
    id: 22,
    group: '1. Refs & Portals (21–25)',
    title: 'Workout Timer (useRef)',
    description: 'Таймери тренувань із setTimeout / clearTimeout у ref та списком виконаних вправ.',
    Component: Task22WorkoutTimer,
    source: Task22Source,
  },
  {
    id: 23,
    group: '1. Refs & Portals (21–25)',
    title: 'forwardRef Input',
    description: 'Проброс ref у кастомний <Input /> через React.forwardRef для зчитування значень.',
    Component: Task23ForwardRefInput,
    source: Task23Source,
  },
  {
    id: 24,
    group: '1. Refs & Portals (21–25)',
    title: 'useImperativeHandle Form',
    description: 'Експорт методу clear() з <Form /> через useImperativeHandle та скидання форми.',
    Component: Task24ImperativeForm,
    source: Task24Source,
  },
  {
    id: 25,
    group: '1. Refs & Portals (21–25)',
    title: 'Toast Portal (#modal)',
    description: 'Рендеринг сповіщення <Toast /> через ReactDOM.createPortal у контейнер #modal.',
    Component: Task25ToastPortal,
    source: Task25Source,
  },
  {
    id: 26,
    group: '2. Context API & useReducer (26–27)',
    title: 'ThemeContext Provider',
    description: 'Перемикання теми light ↔ dark у Header та Page через React Context API.',
    Component: Task26ThemeContext,
    source: Task26Source,
  },
  {
    id: 27,
    group: '2. Context API & useReducer (26–27)',
    title: 'counterReducer',
    description: 'Лічильник із діями INCREMENT, DECREMENT, RESET через React.useReducer().',
    Component: Task27CounterReducer,
    source: Task27Source,
  },
  {
    id: 28,
    group: '3. Additional Practice (28–37)',
    title: 'First JSX Exercise',
    description: 'Базовий React-компонент із заголовком та текстом практики.',
    Component: Task28ExerciseDone,
    source: Task28Source,
  },
  {
    id: 29,
    group: '3. Additional Practice (28–37)',
    title: 'ExerciseComponent',
    description: 'Винесення та імпорт дочірнього компонента <ExerciseComponent />.',
    Component: Task29ExerciseWrapper,
    source: Task29Source,
  },
  {
    id: 30,
    group: '3. Additional Practice (28–37)',
    title: 'Demo Shop Products',
    description: 'Вітрина товарів <Product title price description /> із передачею пропсів.',
    Component: Task30ProductProps,
    source: Task30Source,
  },
  {
    id: 31,
    group: '3. Additional Practice (28–37)',
    title: 'Todos & Card Wrapper',
    description: 'Список завдань із композицією через універсальний контейнер <Card />.',
    Component: Task31TodosCard,
    source: Task31Source,
  },
  {
    id: 32,
    group: '3. Additional Practice (28–37)',
    title: 'Bookmark Event',
    description: 'Обробник події натискання кнопки Bookmark з виводом у консоль.',
    Component: Task32BookmarkEvent,
    source: Task32Source,
  },
  {
    id: 33,
    group: '3. Additional Practice (28–37)',
    title: 'Apply Discount State',
    description: 'Зміна ціни $100 → $75 через хук useState().',
    Component: Task33DiscountStateV2,
    source: Task33Source,
  },
  {
    id: 34,
    group: '3. Additional Practice (28–37)',
    title: 'Message Validation',
    description: 'Перевірка довжини повідомлення (trim().length >= 3) у реальному часі.',
    Component: Task34MessageValidation,
    source: Task34Source,
  },
  {
    id: 35,
    group: '3. Additional Practice (28–37)',
    title: 'Counter State',
    description: 'Інкремент лічильника через функціональне оновлення prevCounter => prevCounter + 1.',
    Component: Task35CounterState,
    source: Task35Source,
  },
  {
    id: 36,
    group: '3. Additional Practice (28–37)',
    title: 'Styled Todo List',
    description: 'Стилізований список завдань DUMMY_TODOS із компонентом <Todo />.',
    Component: Task36TodoListStyled,
    source: Task36Source,
  },
  {
    id: 37,
    group: '3. Additional Practice (28–37)',
    title: 'Conditional Alert v2',
    description: 'Умовне відображення діалогу підтвердження видалення (#alert).',
    Component: Task37ConditionalAlertV2,
    source: Task37Source,
  },
];
