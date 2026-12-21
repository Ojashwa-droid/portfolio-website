import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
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
    screen
      .getAllByAltText(/Portrait of Ojashwa Tripathi/i)
      .forEach((image) => expect(image).toHaveAttribute('src', '/images/profile-photo.png'));
    expect(screen.getByRole('button', { name: /View full diagram/i })).toBeInTheDocument();

    // Proof strip items
    expect(screen.getByText('9.24 CGPA')).toBeInTheDocument();
    expect(screen.getByText('450+ DSA problems')).toBeInTheDocument();
    expect(screen.getByText('LeetCode peak 1651')).toBeInTheDocument();
    expect(screen.getByText('3 shipped projects')).toBeInTheDocument();
    expect(screen.getByText(/39 automated tests/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /CampusCode/i }));
    expect(screen.getByText(/14 REST\/SSE endpoints/)).toBeInTheDocument();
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

  it('opens the selected architecture diagram with zoom, fit, and original-image controls', async () => {
    render(<App />);

    fireEvent.click(screen.getByRole('tab', { name: /CampusCode/i }));
    fireEvent.click(screen.getByRole('button', { name: /View full diagram/i }));

    const dialog = await screen.findByRole('dialog', {
      name: /CampusCode architecture diagram/i,
    });
    const accessibilityResults = await axe.run(dialog);
    expect(accessibilityResults.violations).toHaveLength(0);
    expect(within(dialog).getByRole('img')).toHaveAttribute(
      'src',
      '/images/campuscode-architecture.svg'
    );
    expect(
      within(dialog).getByRole('link', {
        name: /Open CampusCode architecture diagram in a new tab/i,
      })
    ).toHaveAttribute('target', '_blank');

    const zoomLevel = within(dialog).getByLabelText('Zoom level');
    const initialZoom = zoomLevel.textContent;
    fireEvent.click(within(dialog).getByRole('button', { name: 'Zoom in' }));
    await waitFor(() => expect(zoomLevel.textContent).not.toBe(initialZoom));

    fireEvent.click(within(dialog).getByRole('button', { name: 'Fit diagram to screen' }));
    expect(zoomLevel).toHaveTextContent(/^\d+%$/);
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close diagram viewer' }));
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
  });

  it('closes the architecture viewer with Escape', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /View full diagram/i }));

    const dialog = await screen.findByRole('dialog', {
      name: /OmniSearch architecture diagram/i,
    });
    fireEvent.keyDown(dialog, { key: 'Escape' });

    await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
  });

  it('shows engineering FAQ answers through a single-open accessible accordion', async () => {
    render(<App />);

    const faq = screen.getByRole('region', {
      name: /How I solve problems and design systems/i,
    });
    const questions = [
      'How do you handle a difficult engineering problem?',
      'How do you stop an AI system from making things up?',
      'How do you design work that takes a long time to finish?',
      'How do you keep a system reliable under resource limits?',
    ];
    const items = questions.map((question) => ({
      question,
      button: within(faq).getByRole('button', { name: question }),
    }));
    const buttons = items.map((item) => item.button);

    expect(buttons).toHaveLength(4);
    buttons.forEach((button) => expect(button).toHaveAttribute('aria-expanded', 'false'));

    for (const [index, item] of items.entries()) {
      const { button, question } = item;
      fireEvent.click(button);
      expect(button).toHaveAttribute('aria-expanded', 'true');
      buttons.forEach((otherButton, otherIndex) => {
        expect(otherButton).toHaveAttribute('aria-expanded', String(otherIndex === index));
      });

      const answer = within(faq).getByRole('region', { name: question });
      expect(button).toHaveAttribute('aria-controls', answer.id);
      expect(within(answer).getByText('Problem.')).toBeInTheDocument();
      expect(within(answer).getByText('What I did.')).toBeInTheDocument();
      expect(within(answer).getByText('Result.')).toBeInTheDocument();
    }

    expect(await axe.run(faq).then((results) => results.violations)).toHaveLength(0);

    expect(
      faq.compareDocumentPosition(document.getElementById('contact')!) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });

  it('renders resume links with Ojashwa_Tripathi_Resume.pdf and quick section navigation', () => {
    render(<App />);
    const resumeLinks = screen.getAllByRole('link', { name: /resume/i });
    expect(resumeLinks.length).toBeGreaterThanOrEqual(3);
    for (const link of resumeLinks) {
      expect(link).toHaveAttribute('href', '/Ojashwa_Tripathi_Resume.pdf');
      expect(link).toHaveAttribute('download', 'Ojashwa_Tripathi_Resume.pdf');
    }
    expect(
      screen.getByRole('navigation', { name: /quick section navigation/i })
    ).toBeInTheDocument();
  });

  it('has no detectable axe accessibility violations', async () => {
    const { container } = render(<App />);
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
