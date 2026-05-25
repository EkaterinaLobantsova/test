import './input.css';
import { IMaskInput } from 'react-imask';

function Input({
  name,
  placeholder,
  value,
  onChange,
  type = 'text',
  hint,
  mask,
  textarea = false,
}) {
  //const isValid = hint?.message?.includes('коррект');

  return (
    <div className='input-wrapper'>
      {textarea ? (
        <textarea
          className='input'
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
      ) : mask ? (
        <IMaskInput
          mask={mask}
          value={value}
          onAccept={(val) =>
            onChange({
              target: {
                name,
                value: val,
              },
            })
          }
          className='input'
          placeholder={placeholder}
        />
      ) : (
        <input
          className='input'
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
      )}
      {hint && <span className={`hint ${hint.valid ? 'valid' : 'invalid'}`}>{hint.message}</span>}
    </div>
  );
}

export default Input;
