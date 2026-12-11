import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

const skillOptions = ['React', 'JavaScript', 'CSS', 'HTML', 'Git', 'Figma'];
const majorOptions = ['Computer Science', 'Computer Engineering', 'Information Technology', 'Other'];
const emptyProfile = { name: '', studentId: '', major: majorOptions[0], year: '1', bio: '', skills: [] };

function validate(profile) {
  const errors = {};
  if (!profile.name.trim()) errors.name = 'Add your name to the profile.';
  if (!/^\d{10}$/.test(profile.studentId)) errors.studentId = 'Use exactly 10 digits for this practice ID.';
  return errors;
}

export default function FormsExercise() {
  const [profile, setProfile] = useState(emptyProfile);
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);
  const [photo, setPhoto] = useState('');
  const [copyMessage, setCopyMessage] = useState('');
  const [theme, setTheme] = useState('rose');

  useEffect(() => () => {
    if (photo) URL.revokeObjectURL(photo);
  }, [photo]);

  const initials = useMemo(() => profile.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'VP', [profile.name]);

  function update(field, value) {
    setProfile((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
    setSaved(false);
  }

  function toggleSkill(skill) {
    const isSelected = profile.skills.includes(skill);
    if (!isSelected && profile.skills.length >= 3) return;
    update('skills', isSelected ? profile.skills.filter((item) => item !== skill) : [...profile.skills, skill]);
  }

  function choosePhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((current) => ({ ...current, photo: 'Choose an image file.' }));
      event.target.value = '';
      return;
    }
    setErrors((current) => ({ ...current, photo: '' }));
    setPhoto(URL.createObjectURL(file));
    setSaved(false);
  }

  function saveProfile(event) {
    event.preventDefault();
    const nextErrors = validate(profile);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setSaved(false);
      return;
    }
    setSaved(true);
  }

  async function copyProfile() {
    const data = { ...profile, name: profile.name.trim(), photoIncluded: Boolean(photo) };
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopyMessage('Profile JSON copied.');
    } catch {
      setCopyMessage('Clipboard access is unavailable here.');
    }
  }

  return (
    <div className={`content-page forms-exercise forms-exercise--${theme}`}>
      <header className="forms-heading">
        <div>
          <p className="eyebrow">WEEK 13_2 · OPTIONAL PRACTICE</p>
          <h1>Build a profile.<br /><em>See your state.</em></h1>
          <p>Practice controlled inputs, field validation, checkbox arrays, and a preview that responds as you type.</p>
        </div>
        <div className="forms-heading__tools">
          <Link className="text-link" to="/">← Back to the assignments</Link>
          <div className="paper-picker" role="group" aria-label="Choose a preview color">
            <span>Card color</span>
            {['rose', 'sage', 'blue'].map((color) => (
              <button
                key={color}
                className={`paper-swatch paper-swatch--${color}`}
                type="button"
                aria-label={`Use ${color} card color`}
                aria-pressed={theme === color}
                onClick={() => setTheme(color)}
              />
            ))}
          </div>
        </div>
      </header>

      <div className="forms-workspace">
        <form className="profile-form" onSubmit={saveProfile} noValidate>
          <div className="form-section-heading">
            <span>01 / INPUT</span>
            <div><h2>Student details</h2><p>Every field updates the card beside this form.</p></div>
          </div>

          <div className="form-field">
            <label htmlFor="practice-name">Full name</label>
            <input id="practice-name" autoComplete="name" value={profile.name} onChange={(event) => update('name', event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'practice-name-error' : undefined} placeholder="e.g. Vision Parajuli" />
            {errors.name && <span className="field-error" id="practice-name-error">{errors.name}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="practice-id">Student ID <span>10 digits</span></label>
            <input id="practice-id" inputMode="numeric" autoComplete="off" maxLength={10} value={profile.studentId} onChange={(event) => update('studentId', event.target.value.replace(/\D/g, '').slice(0, 10))} aria-invalid={Boolean(errors.studentId)} aria-describedby={errors.studentId ? 'practice-id-error' : 'practice-id-help'} placeholder="0123456789" />
            {errors.studentId ? <span className="field-error" id="practice-id-error">{errors.studentId}</span> : <small id="practice-id-help">{profile.studentId.length} / 10 digits</small>}
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="practice-major">Major</label>
              <select id="practice-major" value={profile.major} onChange={(event) => update('major', event.target.value)}>
                {majorOptions.map((major) => <option key={major}>{major}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="practice-year">Year</label>
              <select id="practice-year" value={profile.year} onChange={(event) => update('year', event.target.value)}>
                {['1', '2', '3', '4', 'Graduate'].map((year) => <option key={year} value={year}>{year === 'Graduate' ? year : `Year ${year}`}</option>)}
              </select>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="practice-bio">A short introduction <span>{profile.bio.length} / 200</span></label>
            <textarea id="practice-bio" rows="4" maxLength={200} value={profile.bio} onChange={(event) => update('bio', event.target.value)} placeholder="What are you learning or building right now?" />
            <small>The character limit is enforced by the controlled field.</small>
          </div>

          <fieldset className="skill-fieldset">
            <legend>Skills <span>Choose up to 3 · {profile.skills.length}/3 selected</span></legend>
            <div className="skill-options">
              {skillOptions.map((skill) => {
                const checked = profile.skills.includes(skill);
                const disabled = !checked && profile.skills.length >= 3;
                return <label className={disabled ? 'skill-option is-disabled' : 'skill-option'} key={skill}>
                  <input type="checkbox" checked={checked} disabled={disabled} onChange={() => toggleSkill(skill)} />
                  <span>{skill}</span>
                </label>;
              })}
            </div>
            <small>{profile.skills.length >= 3 ? 'Three selected. Remove one to choose another.' : 'Choose the skills you would like to highlight.'}</small>
          </fieldset>

          <div className="form-field photo-field">
            <label htmlFor="practice-photo">Profile image <span>optional</span></label>
            <input id="practice-photo" type="file" accept="image/*" onChange={choosePhoto} aria-describedby={errors.photo ? 'practice-photo-error' : undefined} />
            {errors.photo && <span className="field-error" id="practice-photo-error">{errors.photo}</span>}
          </div>

          <div className="profile-form__actions">
            <button className="button button--primary" type="submit">Save profile <span aria-hidden="true">↗</span></button>
            <button className="text-button" type="button" onClick={() => { setProfile(emptyProfile); setErrors({}); setSaved(false); setPhoto(''); setCopyMessage(''); }}>Clear form</button>
          </div>
          {saved && <p className="form-alert form-alert--success" role="status">Profile saved. The preview is ready to copy.</p>}
        </form>

        <aside className="profile-preview" aria-label="Live student card preview">
          <div className="preview-topline"><span>02 / LIVE PREVIEW</span><span>W13—02</span></div>
          <article className="student-card">
            <div className="student-card__school"><span>VP</span><div><strong>STUDENT PROFILE</strong><small>GACHON UNIVERSITY · PRACTICE</small></div></div>
            {photo ? <img className="student-card__photo" src={photo} alt="Selected profile preview" /> : <div className="student-card__initials" aria-hidden="true">{initials}</div>}
            <p className="student-card__year">{profile.year === 'Graduate' ? 'GRADUATE' : `YEAR ${profile.year}`}</p>
            <h2>{profile.name.trim() || 'Your name'}</h2>
            <p className="student-card__major">{profile.studentId || 'ID —'} <span>·</span> {profile.major}</p>
            <div className="student-card__bio"><div><strong>INTRODUCTION</strong><span>{profile.bio.length}/200</span></div><p>{profile.bio || 'Your introduction will appear here as you type.'}</p></div>
            <div className="student-card__skills"><strong>SKILLS</strong><ul>{profile.skills.length ? profile.skills.map((skill) => <li key={skill}>{skill}</li>) : <li className="student-card__empty">Choose up to three skills</li>}</ul></div>
            <div className="student-card__footer"><span>LEARNING BY MAKING</span><span>2026</span></div>
          </article>
          <button className="button button--quiet copy-profile" type="button" onClick={copyProfile}>Copy profile JSON <span aria-hidden="true">⧉</span></button>
          {copyMessage && <p className="copy-status" role="status">{copyMessage}</p>}
          <div className="exercise-notes"><p className="eyebrow">WHAT THIS PRACTISES</p><ol><li><span>01</span> State controls every field value.</li><li><span>02</span> Validation explains what needs fixing.</li><li><span>03</span> Skills are stored as an array.</li><li><span>04</span> The preview reflects the same state.</li></ol></div>
        </aside>
      </div>
    </div>
  );
}
