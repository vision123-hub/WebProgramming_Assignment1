import '@testing-library/jest-dom';
import { render, screen, within } from '@testing-library/react';
import CourseCatalog from './CourseCatalog';
import FridayExercises from './FridayExercises';

describe('Week 11 component assignments', () => {
  test('Course Catalog renders the required exact records and badge states', () => {
    render(<CourseCatalog />);

    const catalog = screen.getByRole('region', { name: 'Course Catalog' });
    expect(within(catalog).getByText('Web Programming')).toBeInTheDocument();
    expect(within(catalog).getByText('Dr. Toshpulatov')).toBeInTheDocument();
    expect(within(catalog).getByText('Database Systems')).toBeInTheDocument();
    expect(within(catalog).getByText('Dr. Kim')).toBeInTheDocument();
    expect(within(catalog).getByText('Mobile App Dev')).toBeInTheDocument();
    expect(within(catalog).getByText('Dr. Lee')).toBeInTheDocument();
    expect(within(catalog).getAllByText('필수')).toHaveLength(2);
    expect(within(catalog).getByText('선택')).toBeInTheDocument();
  });

  test('Friday exercises show the default ProfileCard avatar and keyed notification examples', () => {
    render(<FridayExercises />);

    const exercises = screen.getByRole('region', { name: 'Practice Exercises 1–3' });
    const avatar = within(exercises).getByRole('img', { name: "Dr. Toshpulatov's avatar" });
    expect(avatar).toHaveAttribute('src', expect.stringContaining('profile-placeholder.svg'));
    expect(within(exercises).getByRole('list', { name: 'Example notifications' })).toHaveTextContent('Profile updated successfully');
    expect(within(exercises).getByRole('list', { name: 'Example notifications' })).toHaveTextContent('Password expires in 3 days');
    expect(within(exercises).getByRole('list', { name: 'Example notifications' })).toHaveTextContent('New lecture materials available');
  });

  test('Card renders the content passed through children', () => {
    render(<FridayExercises />);
    expect(screen.getByText('Functional components')).toBeInTheDocument();
    expect(screen.getByText('Props and defaults')).toBeInTheDocument();
  });
});
