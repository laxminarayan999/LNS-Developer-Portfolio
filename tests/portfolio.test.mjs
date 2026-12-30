import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { personalInfo } = await import('../src/data/personalInfo.js');
const { socialLinks } = await import('../src/data/socialLinks.js');
const { skillCategories } = await import('../src/data/skills.js');
const { projects } = await import('../src/data/projects.js');
const { navigation } = await import('../src/data/navigation.js');

test('central personal information matches expected identity', () => {
  assert.equal(personalInfo.fullName, 'Laxmi Narayan Sahu');
  assert.equal(personalInfo.brandName, 'LNS');
  assert.equal(personalInfo.email, 'laxminarayansahu059@gmail.com');
  assert.equal(personalInfo.github.username, 'laxminarayan999');
  assert.equal(personalInfo.education.year, '3rd Year');
  assert.match(personalInfo.education.university, /Shri Shankaracharya Professional University/);
});

test('social links are centralized and externally valid', () => {
  assert.equal(socialLinks.length, 3);
  for (const link of socialLinks) {
    assert.match(link.url, /^https:\/\//);
    assert.ok(
      link.url.includes(link.id === 'instagram' ? 'laxminarayan_999' : 'laxminarayan999'),
    );
  }
  assert.equal(personalInfo.github.url, socialLinks.find((s) => s.id === 'github').url);
  assert.equal(personalInfo.linkedin.url, socialLinks.find((s) => s.id === 'linkedin').url);
  assert.equal(personalInfo.instagram.url, socialLinks.find((s) => s.id === 'instagram').url);
});

test('all seven pages exist in navigation and as page components', () => {
  assert.equal(navigation.length, 7);
  for (const item of navigation) {
    const file = path.join(root, 'src/pages', `${item.label.replace(/\s+/g, '')}.jsx`);
    assert.ok(fs.existsSync(file), `Missing page file: ${file}`);
  }
  assert.ok(fs.existsSync(path.join(root, 'src/mainfile.jsx')));
  assert.ok(fs.existsSync(path.join(root, 'mainfile')));
});

test('skills cover all required categories', () => {
  const titles = skillCategories.map((c) => c.title);
  assert.equal(skillCategories.length, 5);
  assert.ok(titles.includes('Programming Languages'));
  assert.ok(titles.includes('Database'));
  assert.ok(titles.includes('Python Data Science Libraries'));
  assert.ok(titles.includes('Data Science'));
  assert.ok(titles.includes('Development Tools'));
  const allNames = skillCategories.flatMap((c) => c.skills.map((s) => s.name));
  for (const required of ['Python', 'C++', 'Java', 'SQL', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'Git', 'GitHub', 'VS Code', 'Jupyter Notebook']) {
    assert.ok(allNames.includes(required), `Missing skill: ${required}`);
  }
});

test('two real projects are present without invented tech claims', () => {
  assert.equal(projects.length, 2);
  assert.equal(projects[0].name, 'Attendance Management System');
  assert.equal(projects[1].name, 'Refund Processing System');
  for (const project of projects) {
    assert.ok(project.description.length > 40);
    assert.ok(project.thumbnail.endsWith('.svg'));
    assert.ok(fs.existsSync(path.join(root, 'public', project.thumbnail.replace('/LNS-Developer-Portfolio/', ''))));
  }
});

test('required public assets and sound effects exist', () => {
  for (const asset of [
    'public/favicon.svg',
    'public/logo.svg',
    'public/images/profile-placeholder.svg',
    'public/sounds/click.wav',
    'public/sounds/nav.wav',
    'public/sounds/theme.wav',
    'public/sounds/terminal.wav',
    '.github/workflows/deploy.yml',
    '.env.example',
    'vite.config.js',
  ]) {
    assert.ok(fs.existsSync(path.join(root, asset)), `Missing asset: ${asset}`);
  }
  const viteConfig = fs.readFileSync(path.join(root, 'vite.config.js'), 'utf8');
  assert.match(viteConfig, /\/LNS-Developer-Portfolio\//);
});
