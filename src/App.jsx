import React, { useCallback, useState } from 'react'
import Navbar from './components/Navbar'
import Result from './components/Result'
import CodeMirror from '@uiw/react-codemirror';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';

const App = () => {
  const [html_editor, setHtml_editor] = useState('');
  const [css_editor, setCss_editor] = useState('');
  const [js_editor, setJs_editor] = useState('');

  const onChangeHtml = useCallback((value) => {
    console.log(value);
    setHtml_editor(value);
  }, []);

  const onChangeCss = useCallback((value) => {
    console.log(value);
    setCss_editor(value);
  }, []);
  const onChangeJavaScript = useCallback((value) => {
    console.log(value);
    setJs_editor(value);
  }, []);


  // Create HTML Document
  const srcCode = `
<!DOCTYPE html>
<html>
  <head>
    <style>
      ${css_editor}
    </style>
  </head>
  <body>
    ${html_editor}

    <script>
      ${js_editor}
    </script>
  </body>
</html>
`



  return (
    <div className='bg-black'>
      <Navbar />
      <div className='p-2'>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-2'>
          {/* HTML Editor */}
          <div className='bg-[#282c34] p-4 rounded-lg shadow'>
            <h2 className='text-lg font-semibold mb-2 text-white'>HTML</h2>
            <CodeMirror
              className="text-xl border-gray-700 border"
              value={html_editor}
              height="342px"
              theme="dark"
              extensions={[html(true)]}
              onChange={onChangeHtml}
            />

          </div>

          {/* CSS Editor */}

          <div className='bg-[#282c34] p-4 rounded-lg shadow'>
            <h2 className='text-lg font-semibold mb-2 text-white'>CSS</h2>
            <CodeMirror
              className="text-xl border-gray-700 border"
              value={css_editor}
              height="342px"
              theme="dark"
              extensions={[css(true)]}
              onChange={onChangeCss}
            />
          </div>

          {/* JS Editor */}
          <div className='bg-[#282c34] p-4 rounded-lg shadow'>
            <h2 className='text-lg font-semibold mb-2 text-white'>JAVASCRIPT</h2>
            <CodeMirror
              className="text-xl border-gray-700 border"
              value={js_editor}
              height="342px"
              theme="dark"
              extensions={[javascript(true)]}
              onChange={onChangeJavaScript}
            />
          </div>

        </div>

      </div>
      <Result
        srcCode={srcCode}
      />
    </div>
  )
}

export default App