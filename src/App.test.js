import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio profile and key sections', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /Rutval B\. Thonge/i })
  ).toBeInTheDocument();
  expect(screen.getByText('LTM')).toBeInTheDocument();
  expect(screen.getByText('Sarva Suvidhaen')).toBeInTheDocument();
  expect(screen.getByText(/Brain Tumour Detection Website/i)).toBeInTheDocument();
  expect(screen.getByText(/Railway Management Applications/i)).toBeInTheDocument();
  expect(
    screen.getByText(/PES Modern College of Engineering, Pune/i)
  ).toBeInTheDocument();
  expect(screen.getByText(/Java Full Stack Development/i)).toBeInTheDocument();
  expect(
    screen.getByText(/Build Responsive Real-World Websites with HTML and CSS/i)
  ).toBeInTheDocument();
  expect(
    screen.getByText(/JavaScript For Beginners Complete Course/i)
  ).toBeInTheDocument();
  expect(screen.getAllByText(/rutvalthonge4312@gmail\.com/i).length).toBeGreaterThan(0);
});
