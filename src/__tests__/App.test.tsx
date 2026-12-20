import { fireEvent, render, screen } from '@testing-library/react';
import * as axe from 'axe-core';
import App from '../App';

describe('Portfolio App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('renders resume-verified identity, 3 core projects, and omits restricted items', () => {
    render(<App />);

    expect(screen.getAllByText(/Ojashwa Tripathi/i).length).toBeGreaterThan(0);
    // Restricted items must not appear
    expect(screen.queryByText(/91125\s*66511/)).not.toBeInTheDocument();
    expect(screen.queryByText(/BBS Inter College/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/willing to relocate/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/stabilized memory/i)).not.toBeInTheDocument();

    // All 3 projects visible in What / How / Why format
    expect(screen.getByRole('heading', { name: 'OmniSearch' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'CampusCode' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Agentic RAG Engine' })).toBeInTheDocument();

    // Real verified URLs present (no .git suffix)
    const links = screen.getAllByRole('link').map((el) => el.getAttribute('href'));
    expect(links).toContain('https://linkedin.com/in/ojashwa-tripathi');
    expect(links).toContain('https://leetcode.com/Plasma-123');
    expect(links).toContain('https://github.com/Ojashwa-droid/campus-code-backend');
    expect(links).toContain('https://github.com/Ojashwa-droid/Agentic-RAG-System');
    expect(links).toContain(
      'https://medium.com/@ojashwatiwari2038/building-omnisearch-a-multimodal-research-engine-on-spring-boot-and-webflux-3a50bc52e2fa'
    );
    expect(links).toContain(
      'https://medium.com/@ojashwatiwari2038/from-github-url-to-evidence-backed-report-building-campuscode-on-spring-boot-33ccbd98d18b'
    );

    // Verified profile photo & architecture diagrams
    expect(
      screen.getByAltText(/Portrait of Ojashwa Tripathi/i)
    ).toHaveAttribute('src', '/images/profile-photo.jpeg');
    expect(
      screen.getByRole('link', { name: /Open full diagram/i })
    ).toHaveAttribute('href', '/images/omnisearch-architecture.svg');

    // Proof strip items
    expect(screen.getByText('9.24 CGPA')).toBeInTheDocument();
    expect(screen.getByText('450+ DSA problems')).toBeInTheDocument();
    expect(screen.getByText('LeetCode peak 1651')).toBeInTheDocument();
    expect(screen.getByText('3 shipped projects')).toBeInTheDocument();
    expect(screen.getByText('39 automated tests')).toBeInTheDocument();
    expect(screen.getByText('14 REST/SSE endpoints')).toBeInTheDocument();
  });

  it('switches theme between light and dark mode', () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: /switch to dark mode/i });
    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    const lightToggle = screen.getByRole('button', { name: /switch to light mode/i });
    fireEvent.click(lightToggle);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('updates the case study blueprint when selecting a project tab', () => {
    render(<App />);
    const campusTab = screen.getByRole('tab', { name: /CampusCode/i });
    fireEvent.click(campusTab);
    expect(
      screen.getByRole('heading', {
        name: /\[02\] CampusCode: Automated repository auditing/i,
      })
    ).toBeInTheDocument();
  });

  it('renders resume links with Ojashwa_Tripathi_Resume.pdf and quick section navigation', () => {
    render(<App />);
    const resumeLinks = screen.getAllByRole('link', { name: /resume/i });
    expect(resumeLinks.length).toBeGreaterThanOrEqual(3);
    for (const link of resumeLinks) {
      expect(link).toHaveAttribute('href', '/Ojashwa_Tripathi_Resume.pdf');
      expect(link).toHaveAttribute('download', 'Ojashwa_Tripathi_Resume.pdf');
    }
    expect(screen.getByRole('navigation', { name: /quick section navigation/i })).toBeInTheDocument();
  });

  it('has no detectable axe accessibility violations', async () => {
    const { container } = render(<App />);
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
