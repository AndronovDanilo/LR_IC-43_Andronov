import Task01Combine from './Task01Combine';
import Task01Source from './Task01Combine.jsx?raw';
import Task02TransformToObjects from './Task02TransformToObjects';
import Task02Source from './Task02TransformToObjects.jsx?raw';
import Task03MainGoal from './Task03MainGoal';
import Task03Source from './Task03MainGoal.jsx?raw';
import Task04User from './Task04User';
import Task04Source from './Task04User.jsx?raw';
import Task05CourseGoal from './Task05CourseGoal';
import Task05Source from './Task05CourseGoal.jsx?raw';
import Task06Card from './Task06Card';
import Task06Source from './Task06Card.jsx?raw';
import Task07LoginEvent from './Task07LoginEvent';
import Task07Source from './Task07LoginEvent.jsx?raw';
import Task08CreateUser from './Task08CreateUser';
import Task08Source from './Task08CreateUser.jsx?raw';
import Task09DiscountState from './Task09DiscountState';
import Task09Source from './Task09DiscountState.jsx?raw';
import Task10ConditionalAlert from './Task10ConditionalAlert';
import Task10Source from './Task10ConditionalAlert.jsx?raw';
import Task11ToggleStyle from './Task11ToggleStyle';
import Task11Source from './Task11ToggleStyle.jsx?raw';
import Task12TodoList from './Task12TodoList';
import Task12Source from './Task12TodoList.jsx?raw';
import Task13FragmentSummary from './Task13FragmentSummary';
import Task13Source from './Task13FragmentSummary.jsx?raw';
import Task14FlexibleInput from './Task14FlexibleInput';
import Task14Source from './Task14FlexibleInput.jsx?raw';
import Task15FlexibleButton from './Task15FlexibleButton';
import Task15Source from './Task15FlexibleButton.jsx?raw';
import Task16FeedbackReview from './Task16FeedbackReview';
import Task16Source from './Task16FeedbackReview.jsx?raw';
import Task17DynamicInlineChoice from './Task17DynamicInlineChoice';
import Task17Source from './Task17DynamicInlineChoice.jsx?raw';
import Task18DynamicClassChoice from './Task18DynamicClassChoice';
import Task18Source from './Task18DynamicClassChoice.jsx?raw';
import Task19DynamicInlineToggle from './Task19DynamicInlineToggle';
import Task19Source from './Task19DynamicInlineToggle.jsx?raw';
import Task20ProfileCss from './Task20ProfileCss';
import Task20Source from './Task20ProfileCss.jsx?raw';

export const lab8Tasks = [
  {
    id: 1,
    group: '1. JS Refresher (1–2)',
    title: 'combine(a, b, c)',
    description: 'JS-функція обчислення виразу a * b / c з інтерактивним раннером параметрів.',
    Component: Task01Combine,
    source: Task01Source,
  },
  {
    id: 2,
    group: '1. JS Refresher (1–2)',
    title: 'transformToObjects()',
    description: 'Перетворення масиву чисел у масив об’єктів { val: number } за допомогою .map().',
    Component: Task02TransformToObjects,
    source: Task02Source,
  },
  {
    id: 3,
    group: '2. Components, JSX & Props (3–6)',
    title: 'MainGoal Component',
    description: 'Створення та експорт кастомного React-компонента <MainGoal />.',
    Component: Task03MainGoal,
    source: Task03Source,
  },
  {
    id: 4,
    group: '2. Components, JSX & Props (3–6)',
    title: 'User Data Output',
    description: 'Виведення динамічних даних з об’єкта userData у JSX компонента <User />.',
    Component: Task04User,
    source: Task04Source,
  },
  {
    id: 5,
    group: '2. Components, JSX & Props (3–6)',
    title: 'CourseGoal Props',
    description: 'Передача title та description через пропси до компонента <CourseGoal />.',
    Component: Task05CourseGoal,
    source: Task05Source,
  },
  {
    id: 6,
    group: '2. Components, JSX & Props (3–6)',
    title: 'Card Composition',
    description: 'Композиція компонента <Card name={...}>{children}</Card> зі стилями профілю.',
    Component: Task06Card,
    source: Task06Source,
  },
  {
    id: 7,
    group: '3. Events, useState & Lists (7–12)',
    title: 'Login Click Event',
    description: 'Обробка події onClick={handleLogin} та оновлення полів об’єкта user.',
    Component: Task07LoginEvent,
    source: Task07Source,
  },
  {
    id: 8,
    group: '3. Events, useState & Lists (7–12)',
    title: 'Event Arguments',
    description: 'Передача аргументу у функцію-обробник: onClick={() => handleCreateUser("Max")}.',
    Component: Task08CreateUser,
    source: Task08Source,
  },
  {
    id: 9,
    group: '3. Events, useState & Lists (7–12)',
    title: 'Price Discount State',
    description: 'Управління станом ціни ($100 → $75) через React.useState().',
    Component: Task09DiscountState,
    source: Task09Source,
  },
  {
    id: 10,
    group: '3. Events, useState & Lists (7–12)',
    title: 'Conditional Delete Alert',
    description: 'Умовний рендеринг попередження #alert при натисканні Delete / Proceed.',
    Component: Task10ConditionalAlert,
    source: Task10Source,
  },
  {
    id: 11,
    group: '3. Events, useState & Lists (7–12)',
    title: 'Toggle CSS Class',
    description: 'Динамічне перемикання класу active через useState.',
    Component: Task11ToggleStyle,
    source: Task11Source,
  },
  {
    id: 12,
    group: '3. Events, useState & Lists (7–12)',
    title: 'Todo List Rendering',
    description: 'Рендеринг списку DUMMY_TODOS через .map() та компонент <Todo />.',
    Component: Task12TodoList,
    source: Task12Source,
  },
  {
    id: 13,
    group: '4. Fragments, Flexible UI & Binding (13–16)',
    title: 'React Fragments',
    description: 'Використання фрагмента <>...</> у компоненті <Summary /> без зайвих DOM-обгорток.',
    Component: Task13FragmentSummary,
    source: Task13Source,
  },
  {
    id: 14,
    group: '4. Fragments, Flexible UI & Binding (13–16)',
    title: 'Flexible Input Wrapper',
    description: 'Гнучкий <Input richText ...props />: вибір між <input> і <textarea> з пробросом пропсів.',
    Component: Task14FlexibleInput,
    source: Task14Source,
  },
  {
    id: 15,
    group: '4. Fragments, Flexible UI & Binding (13–16)',
    title: 'Flexible Button & Icons',
    description: 'Компонент <Button mode="filled|outline|text" Icon={...} {...props} /> з іконками.',
    Component: Task15FlexibleButton,
    source: Task15Source,
  },
  {
    id: 16,
    group: '4. Fragments, Flexible UI & Binding (13–16)',
    title: 'Two-Way Binding Review',
    description: 'Двостороннє зв’язування полів відгуку та імені з живим попереднім переглядом <Review />.',
    Component: Task16FeedbackReview,
    source: Task16Source,
  },
  {
    id: 17,
    group: '5. Dynamic Styling (17–20)',
    title: 'Inline Color Choice',
    description: 'Динамічний inline-стиль style={{ color: textColor }} за вибором Yes / No.',
    Component: Task17DynamicInlineChoice,
    source: Task17Source,
  },
  {
    id: 18,
    group: '5. Dynamic Styling (17–20)',
    title: 'Class Color Choice',
    description: 'Динамічний CSS-клас highlight-green / highlight-red за вибором Yes / No.',
    Component: Task18DynamicClassChoice,
    source: Task18Source,
  },
  {
    id: 19,
    group: '5. Dynamic Styling (17–20)',
    title: 'Inline Style Toggle',
    description: 'Перемикання кольору тексту red ↔ white через inline style та useState.',
    Component: Task19DynamicInlineToggle,
    source: Task19Source,
  },
  {
    id: 20,
    group: '5. Dynamic Styling (17–20)',
    title: 'Styled Profile Card',
    description: 'Базовий профільний компонент із зовнішніми стилями та обробником кліку.',
    Component: Task20ProfileCss,
    source: Task20Source,
  },
];
