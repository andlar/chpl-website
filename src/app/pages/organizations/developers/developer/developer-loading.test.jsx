import React from 'react';
import { render, screen } from '@testing-library/react';

import ChplDeveloperLoading from './developer-loading';

describe('the developer page skeleton', () => {
  it('announces only the page loading', () => {
    render(<ChplDeveloperLoading showUsers />);

    expect(screen.getAllByRole('status')).toHaveLength(1);
    expect(screen.getByRole('status')).toHaveTextContent('Loading developer');
  });

  it('shows the Manage Users card skeleton, with its real title, to those who can manage users', () => {
    render(<ChplDeveloperLoading showUsers />);

    expect(screen.getByText('Manage Users')).toBeInTheDocument();
  });

  it('shows no users card skeleton to anyone else', () => {
    render(<ChplDeveloperLoading showUsers={false} />);

    expect(screen.queryByText('Manage Users')).not.toBeInTheDocument();
  });
});
