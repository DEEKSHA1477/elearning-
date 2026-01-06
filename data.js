// This file holds all your static course data.
const courses = [
    {
        id: 1,
        title: "Introduction to HTML",
        description: "Learn the fundamental building blocks of the web.",
        image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzk5Mzh8MHwxfGFsbHx8fHx8fHx8fDE3MzAyODcwOTJ8&ixlib=rb-4.0.3&q=80&w=1080",
        altText: "A laptop showing HTML code.",
        modules: [
            {
                moduleId: "m1",
                title: "Module 1: Getting Started",
                lessons: [
                    {
                        lessonId: "1-1",
                        title: "What is HTML?",
                        // --- UPDATED VIDEO LINK ---
                        videoUrl: "https://www.youtube.com/embed/dD2EISBDjWM",
                        transcript: `
                            <p>HTML stands for <b>HyperText Markup Language</b>. It's the standard markup language for documents designed to be displayed in a web browser.</p>
                            <p>Key points:</p>
                            <ul>
                                <li>It is not a programming language.</li>
                                <li>It's a markup language, used to <b>structure</b> content.</li>
                                <li>It uses "tags" to define elements like headings, paragraphs, and links.</li>
                            </ul>
                        `,
                        pointsToRemember: [
                            "HTML stands for <b>HyperText Markup Language</b>.",
                            "It is the standard markup language for creating web pages.",
                            "HTML describes the <b>structure</b> of a web page, it is not a programming language."
                        ],
                        quiz: {
                            question: "What does HTML stand for?",
                            options: [
                                { text: "HyperText Markup Language", correct: true },
                                { text: "High-Level Text Language", correct: false },
                                { text: "Hyperlinks and Text Markup", correct: false }
                            ]
                        }
                    },
                    {
                        lessonId: "1-2",
                        title: "Basic HTML Tags & Elements",
                        // --- UPDATED VIDEO LINK ---
                        videoUrl: "https://www.youtube.com/embed/uMIjPKUXEEE",
                        transcript: `
                            <p>An HTML element is defined by a start tag, some content, and an end tag.</p>
                            <p>For example:</p>
                            <pre><code>&lt;h1&gt;This is a Heading&lt;/h1&gt;</code></pre>
                            <pre><code>&lt;p&gt;This is a paragraph.&lt;/p&gt;</code></pre>
                            <ul>
                                <li><code>&lt;h1&gt;</code> is the opening tag.</li>
                                <li><code>&lt;/h1&gt;</code> is the closing tag.</li>
                                <li>"This is a Heading" is the content.</li>
                            </ul>
                        `,
                        pointsToRemember: [
                            "An HTML element consists of an <b>opening tag</b>, <b>content</b>, and a <b>closing tag</b>.",
                            "Example: <code>&lt;p&gt;This is content.&lt;/p&gt;</code>",
                            "Some elements are 'empty' and don't have a closing tag, like <code>&lt;img&gt;</code>."
                        ],
                        quiz: {
                            question: "What are the three parts of a standard HTML element?",
                            options: [
                                { text: "Tag, Attribute, and Value", correct: false },
                                { text: "Opening tag, Content, and Closing tag", correct: true },
                                { text: "Header, Body, and Footer", correct: false }
                            ]
                        }
                    },
                    {
                        lessonId: "1-3",
                        title: "Your First Web Page",
                        // --- UPDATED VIDEO LINK ---
                        videoUrl: "https://www.youtube.com/embed/-USAeFpVf_A",
                        transcript: `
                            <p>Let's create a full, basic HTML page.</p>
                            <p>All HTML documents must start with a document type declaration: <code>&lt;!DOCTYPE html&gt;</code>.</p>
                            <p>The document itself begins with <code>&lt;html&gt;</code> and ends with <code>&lt;/html&gt;</code>.</p>
                            <p>It contains a <code>&lt;head&gt;</code> (for metadata like the title) and a <code>&lt;body&gt;</code> (for all visible content).</p>
                            <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;My First Page&lt;/title&gt;
&lt;/head&gt;
&Goody&gt;
    &lt;h1&gt;Hello, World!&lt;/h1&gt;
    &lt;p&gt;This is my first web page.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
                        `,
                        pointsToRemember: [
                            "All HTML documents must start with <code>&lt;!DOCTYPE html&gt;</code>.",
                            "The <code>&lt;html&gt;</code> tag is the root element.",
                            "The <code>&lt;head&gt;</code> tag contains meta-information (like the title).",
                            "The <code>&lt;body&gt;</code> tag contains all the visible content."
                        ],
                        quiz: {
                            question: "Which tag contains all the visible content of a web page?",
                            options: [
                                { text: "<code>&lt;head&gt;</code>", correct: false },
                                { text: "<code>&lt;main&gt;</code>", correct: false },
                                { text: "<code>&lt;body&gt;</code>", correct: true }
                            ]
                        }
                    }
                ]
            },
            {
                moduleId: "m2",
                title: "Module 2: Core Content Tags",
                lessons: [
                    {
                        lessonId: "2-1",
                        title: "Headings & Paragraphs",
                        videoUrl: "https://www.youtube.com/embed/kUMe1FH4CHE?start=1742",
                        transcript: `
                            <p>Headings are defined with <code>&lt;h1&gt;</code> through <code>&lt;h6&gt;</code> tags. <code>&lt;h1&gt;</code> is the most important heading, and <code>&lt;h6&gt;</code> is the least.</p>
                            <p>Paragraphs are defined with the <code>&lt;p&gt;</code> tag. Browsers automatically add some white space (a margin) before and after a paragraph.</p>
                            <pre><code>&lt;h1&gt;Main Title&lt;/h1&gt;
&lt;h2&gt;Subtitle&lt;/h2&gt;
&lt;p&gt;This is a paragraph of text.&lt;/p&gt;
&lt;p&gt;This is another paragraph.&lt;/p&gt;</code></pre>
                        `,
                        pointsToRemember: [
                            "Headings are defined from <code>&lt;h1&gt;</code> (most important) to <code>&lt;h6&gt;</code> (least important).",
                            "Paragraphs are defined with the <code>&lt;p&gt;</code> tag.",
                            "Use headings in logical order to structure your page."
                        ],
                        quiz: {
                            question: "Which tag produces the largest, most important heading?",
                            options: [
                                { text: "<code>&lt;h6&gt;</code>", correct: false },
                                { text: "<code>&lt;h1&gt;</code>", correct: true },
                                { text: "<code>&lt;heading&gt;</code>", correct: false }
                            ]
                        }
                    },
                    {
                        lessonId: "2-2",
                        title: "Text Formatting",
                        videoUrl: "https://www.youtube.com/embed/HD13eq_Pmp8?start=1300",
                        transcript: `
                            <p>HTML has several elements for defining text with a special meaning.</p>
                            <ul>
                                <li><code>&lt;b&gt;</code> - <b>Bold text</b> (use <code>&lt;strong&gt;</code> for importance)</li>
                                <li><code>&lt;i&gt;</code> - <i>Italic text</i> (use <code>&lt;em&gt;</code> for emphasis)</li>
                                <li><code>&lt;u&gt;</code> - <u>Underlined text</u></li>
                                <li><code>&lt;strong&gt;</code> - <strong>Important text</strong></li>
                                <li><code>&lt;em&gt;</code> - <em>Emphasized text</em></li>
                                <li><code>&lt;sub&gt;</code> - <sub>Subscript text</sub></li>
                                <li><code>&lt;sup&gt;</code> - <sup>Superscript text</sup></li>
                            </ul>
                        `,
                        pointsToRemember: [
                            "<code>&lt;strong&gt;</code> is for <strong>important</strong> text (semantically bold).",
                            "<code>&lt;em&gt;</code> is for <em>emphasized</em> text (semantically italic).",
                            "<code>&lt;b&gt;</code> and <code>&lt;i&gt;</code> are purely stylistic (bold/italic) and should be used less.",
                            "<code>&lt;sub&gt;</code> and <code>&lt;sup&gt;</code> are for subscript and superscript text."
                        ],
                        quiz: {
                            question: "Which tag should be used to indicate text is *important*?",
                            options: [
                                { text: "<code>&lt;b&gt;</code>", correct: false },
                                { text: "<code>&lt;i&gt;</code>", correct: false },
                                { text: "<code>&lt;strong&gt;</code>", correct: true }
                            ]
                        }
                    },
                    {
                        lessonId: "2-3",
                        title: "Links (Anchor Tag)",
                        videoUrl: "https://www.youtube.com/embed/HD13eq_Pmp8?start=580",
                        transcript: `
                            <p>The <code>&lt;a&gt;</code> tag, or "anchor" tag, defines a hyperlink.</p>
                            <p>The <code>href</code> attribute specifies the URL of the page the link goes to.</p>
                            <p>The <code>target="_blank"</code> attribute opens the link in a new browser tab.</p>
                            <pre><code>&lt;!-- A link to another website --&gt;
&lt;a href="https://www.google.com"&gt;Visit Google&lt;/a&gt;

&lt;!-- Opens in a new tab --&gt;
&lt;a href="https://www.google.com" target="_blank"&gt;Visit Google in New Tab&lt;/a&gt;</code></pre>
                        `,
                        pointsToRemember: [
                            "Links are created with the <code>&lt;a&gt;</code> (anchor) tag.",
                            "The <code>href</code> attribute specifies the destination URL.",
                            "Use <code>target=\"_blank\"</code> to open the link in a new tab."
                        ],
                        quiz: {
                            question: "Which attribute specifies the URL a link goes to?",
                            options: [
                                { text: "<code>src</code>", correct: false },
                                { text: "<code>href</code>", correct: true },
                                { text: "<code>link</code>", correct: false }
                            ]
                        }
                    },
                    {
                        lessonId: "2-4",
                        title: "Images",
                        videoUrl: "https://www.youtube.com/embed/HD13eq_Pmp8?start=761",
                        transcript: `
                            <p>The <code>&lt;img&gt;</code> tag is used to embed an image in an HTML page. It is an "empty" tag, meaning it has no closing tag.</p>
                            <ul>
                                <li>The <code>src</code> attribute specifies the path to the image.</li>
                                <li>The <code>alt</code> attribute provides alternate text, which is crucial for accessibility.</li>
                            </ul>
                            <pre><code>&lt;img src="my_image.jpg" alt="A description of my image"&gt;</code></pre>
                        `,
                        pointsToRemember: [
                            "Images are embedded using the <code>&lt;img&gt;</code> tag (it's an empty element).",
                            "The <code>src</code> attribute points to the image URL.",
                            "The <code>alt</code> attribute provides alternate text and is <b>essential</b> for accessibility."
                        ],
                        quiz: {
                            question: "Which <code>&lt;img&gt;</code> attribute is most important for accessibility?",
                            options: [
                                { text: "<code>src</code>", correct: false },
                                { text: "<code>title</code>", correct: false },
                                { text: "<code>alt</code>", correct: true }
                            ]
                        }
                    }
                ]
            },
            {
                moduleId: "m3",
                title: "Module 3: Lists & Tables",
                lessons: [
                    {
                        lessonId: "3-1",
                        title: "Unordered & Ordered Lists",
                        videoUrl: "https://www.youtube.com/embed/HD13eq_Pmp8?start=1422",
                        transcript: `
                            <p>An <b>unordered list</b> (<code>&lt;ul&gt;</code>) starts with the <code>&lt;ul&gt;</code> tag. Each list item starts with the <code>&lt;li&gt;</code> tag. (bullets)</p>
                            <pre><code>&lt;ul&gt;
  &lt;li&gt;Coffee&lt;/li&gt;
  &lt;li&gt;Tea&lt;/li&gt;
&lt;/ul&gt;</code></pre>
                            <p>An <b>ordered list</b> (<code>&lt;ol&gt;</code>) starts with the <code>&lt;ol&gt;</code> tag. Each list item also starts with the <code>&lt;li&gt;</code> tag. (numbers)</p>
                            <pre><code>&lt;ol&gt;
  &lt;li&gt;First item&lt;/li&gt;
  &lt;li&gt;Second item&lt;/li&gt;
&lt;/ol&gt;</code></pre>
                        `,
                        pointsToRemember: [
                            "Use <code>&lt;ul&gt;</code> for an <b>unordered list</b> (bullets).",
                            "Use <code>&lt;ol&gt;</code> for an <b>ordered list</b> (numbers).",
                            "Both list types use <code>&lt;li&gt;</code> for each <b>list item</b>."
                        ],
                        quiz: {
                            question: "Which tag is used for a numbered list?",
                            options: [
                                { text: "<code>&lt;ul&gt;</code>", correct: false },
                                { text: "<code>&lt;ol&gt;</code>", correct: true },
                                { text: "<code>&lt;li&gt;</code>", correct: false }
                            ]
                        }
                    },
                    {
                        lessonId: "3-2",
                        title: "Tables",
                        videoUrl: "https://www.youtube.com/embed/HD13eq_Pmp8?start=1698",
                        transcript: `
                            <p>HTML tables allow you to arrange data into rows and columns.</p>
                            <ul>
                                <li><code>&lt;table&gt;</code> defines the table.</li>
                                <li><code>&lt;tr&gt;</code> defines a table row.</li>
                                <li><code>&lt;th&gt;</code> defines a table header (bold and centered).</li>
                                <li><code>&lt;td&gt;</code> defines a table cell (data).</li>
                            </ul>
                            <pre><code>&lt;table&gt;
  &lt;tr&gt;
    &lt;th&gt;Firstname&lt;/th&gt;
    &lt;th&gt;Lastname&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Peter&lt;/td&gt;
    &lt;td&gt;Griffin&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
                        `,
                        pointsToRemember: [
                            "Tables are defined by the <code>&lt;table&gt;</code> tag.",
                            "<code>&lt;tr&gt;</code> defines a <b>table row</b>.",
                            "<code>&lt;th&gt;</code> defines a <b>table header</b> cell.",
                            "<code>&lt;td&gt;</code> defines a <b>table data</b> cell."
                        ],
                        quiz: {
                            question: "In an HTML table, what does <code>&lt;tr&gt;</code> stand for?",
                            options: [
                                { text: "Table Row", correct: true },
                                { text: "Table Header", correct: false },
                                { text: "Table Cell", correct: false }
                            ]
                        }
                    }
                ]
            },
            {
                moduleId: "m4",
                title: "Module 4: Forms",
                lessons: [
                    {
                        lessonId: "4-1",
                        title: "The <form> Tag and <label>",
                        videoUrl: "https://www.youtube.com/embed/kUMe1FH4CHE?start=9642",
                        transcript: `
                            <p>The <code>&lt;form&gt;</code> element is a container for all user inputs.</p>
                            <p>The <code>&lt;label&gt;</code> tag is essential for accessibility. The <code>for</code> attribute of the label must match the <code>id</code> of the input field.</p>
                            <pre><code>&lt;form action="/submit-page"&gt;
  
  &lt;label for="fname"&gt;First name:&lt;/label&gt;
  &lt;input type="text" id="fname" name="fname"&gt;
  
&lt;/form&gt;</code></pre>
                        `,
                        pointsToRemember: [
                            "The <code>&lt;form&gt;</code> tag is a container for form elements.",
                            "The <code>&lt;label&gt;</code> tag is crucial for accessibility.",
                            "The <code>for</code> attribute of a <code>&lt;label&gt;</code> must match the <code>id</code> of the <code>&lt;input&gt;</code>."
                        ],
                        quiz: {
                            question: "How do you correctly associate a label with an input field?",
                            options: [
                                { text: "The label's <code>for</code> matches the input's <code>name</code>", correct: false },
                                { text: "The label's <code>for</code> matches the input's <code>id</code>", correct: true },
                                { text: "Put the <code>&lt;input&gt;</code> inside the <code>&lt;label&gt;</code>", correct: false }
                            ]
                        }
                    },
                    {
                        lessonId: "4-2",
                        title: "Input Types",
                        videoUrl: "https://www.youtube.com/embed/9LMOx7ojGhQ?start=100",
                        transcript: `
                            <p>HTML has many input types for forms.</p>
                            <ul>
                                <li><code>&lt;input type="text"&gt;</code> - A single-line text field.</li>
                                <li><code>&lt;input type="password"&gt;</code> - A password field (masks characters).</li>
                                <li><code>&lt;input type="submit"&gt;</code> - A button for submitting the form.</li>
                                <li><code>&lt;input type="radio"&gt;</code> - A radio button (select one).</li>
                                <li><code>&lt;input type="checkbox"&gt;</code> - A checkbox (select many).</li>
                                <li><code>&lt;input type="number"&gt;</code> - A field for numbers.</li>
                                <li><code>&lt;input type="date"&gt;</code> - A date picker.</li>
                            </ul>
                        `,
                        pointsToRemember: [
                            "HTML offers many input types: <code>text</code>, <code>password</code>, <code>radio</code>, <code>checkbox</code>, <code>submit</code>.",
                            "Use <code>type=\"radio\"</code> for \"select one\" options.",
                            "Use <code>type=\"checkbox\"</code> for \"select many\" options."
                        ],
                        quiz: {
                            question: "Which input type allows a user to select *only one* from a list?",
                            options: [
                                { text: "<code>type=\"checkbox\"</code>", correct: false },
                                { text: "<code>type=\"radio\"</code>", correct: true },
                                { text: "<code>type=\"select\"</code>", correct: false }
                            ]
                        }
                    },
                    {
                        lessonId: "4-3",
                        title: "Textarea & Button",
                        videoUrl: "https://www.youtube.com/embed/C4LYuZSiiws",
                        transcript: `
                            <p>The <code>&lt;textarea&gt;</code> tag defines a multi-line text input (like a comment box).</p>
                            <pre><code>&lt;label for="comment"&gt;Your Comment:&lt;/label&gt;
&lt;textarea id="comment" name="comment" rows="5" cols="30"&gt;&lt;/textarea&gt;</code></pre>
                            <p>The <code>&lt;button&gt;</code> tag defines a clickable button. It can be used as an alternative to <code>&lt;input type="submit"&gt;</code>.</p>
                            <pre><code>&lt;button type="submit"&gt;Submit Form&lt;/button&gt;</code></pre>
                        `,
                        pointsToRemember: [
                            "The <code>&lt;textarea&gt;</code> element is used for multi-line text input.",
                            "The <code>&lt;button&gt;</code> tag is a flexible way to create a button.",
                            "<code>&lt;button type=\"submit\"&gt;</code> will submit the form it is inside."
                        ],
                        quiz: {
                            question: "Which tag is used for a multi-line text input box?",
                            options: [
                                { text: "<code>&lt;input type=\"text\"&gt;</code>", correct: false },
                                { text: "<code>&lt;input type=\"multiline\"&gt;</code>", correct: false },
                                { text: "<code>&lt;textarea&gt;</code>", correct: true }
                            ]
                        }
                    }
                ]
            },
            {
                moduleId: "m5",
                title: "Module 5: Media & Semantics",
                lessons: [
                    {
                        lessonId: "5-1",
                        title: "Audio & Video Tags",
                        videoUrl: "https://www.youtube.com/embed/HD13eq_Pmp8?start=990",
                        transcript: `
                            <p>HTML5 introduced tags for embedding media directly.</p>
                            <p>The <code>controls</code> attribute adds play, pause, and volume controls.</p>
                            <pre><code>&lt;!-- Audio Player --&gt;
&lt;audio controls&gt;
  &lt;source src="my_song.mp3" type="audio/mpeg"&gt;
  Your browser does not support the audio element.
&lt;/audio&gt;

&lt;!-- Video Player --&gt;
&lt;video controls width="300"&gt;
  &lt;source src="my_video.mp4" type="video/mp4"&gt;
  Your browser does not support the video tag.
&lt;/video&gt;</code></pre>
                        `,
                        pointsToRemember: [
                            "Use <code>&lt;audio&gt;</code> and <code>&lt;video&gt;</code> to embed media.",
                            "The <code>controls</code> attribute adds the browser's default play/pause/volume controls.",
                            "You can provide multiple <code>&lt;source&gt;</code> tags for different file formats."
                        ],
                        quiz: {
                            question: "Which attribute adds the default play/pause controls to a video?",
                            options: [
                                { text: "<code>play</code>", correct: false },
                                { text: "<code>controls</code>", correct: true },
                                { text: "<code>default</code>", correct: false }
                            ]
                        }
                    },
                    {
                        lessonId: "5-2",
                        title: "Div & Span",
                        videoUrl: "https://www.youtube.com/embed/HD13eq_Pmp8?start=2156",
                        transcript: `
                            <p><code>&lt;div&gt;</code> and <code>&lt;span&gt;</code> are generic containers used for styling.</p>
                            <p><code>&lt;div&gt;</code> is a <b>block-level</b> element. It takes up the full width available and starts on a new line. It's used to group large sections of content.</p>
                            <p><code>&lt;span&gt;</code> is an <b>inline</b> element. It only takes up as much width as necessary and does not start on a new line. It's used to style small parts of text within a line.</p>
                            <pre><code>&lt;div style="background-color: lightgray;"&gt;
  &lt;h2&gt;This is a section&lt;/h2&gt;
  &lt;p&gt;This p-tag is inside the div. So is this &lt;span style="color: blue;"&gt;blue word&lt;/span&gt;.&lt;/p&gt;
&lt;/div&gt;</code></pre>
                        `,
                        pointsToRemember: [
                            "<code>&lt;div&gt;</code> is a <b>block-level</b> container, used to group large sections.",
                            "<code>&lt;span&gt;</code> is an <b>inline</b> container, used to style small parts of text.",
                            "These tags have no semantic meaning; they are purely for styling and layout."
                        ],
                        quiz: {
                            question: "Which element is 'inline' and used to style part of a sentence?",
                            options: [
                                { text: "<code>&lt;div&gt;</code>", correct: false },
                                { text: "<code>&lt;span&gt;</code>", correct: true },
                                { text: "<code>&lt;section&gt;</code>", correct: false }
                            ]
                        }
                    },
                    {
                        lessonId: "5-3",
                        title: "Semantic Tags",
                        videoUrl: "https://www.youtube.com/embed/kUMe1FH4CHE?start=7258",
                        transcript: `
                            <p>Semantic HTML means using tags that describe the meaning of the content. This is great for SEO and accessibility.</p>
                            <ul>
                                <li><code>&lt;header&gt;</code> - Defines a header for a document or section.</li>
                                <li><code>&lt;nav&gt;</code> - Defines a container for navigation links.</li>
                                <li><code>&lt;main&gt;</code> - Defines the main, unique content of the document.</li>
                                <li><code>&lt;footer&gt;</code> - Defines a footer for a document or section.</li>
                                <li><code>&lt;section&gt;</code> - Defines a thematic grouping of content.</li>
                                <li><code>&lt;article&gt;</code> - Defines independent, self-contained content (e.g., a blog post).</li>
                            </ul>
                        `,
                        pointsToRemember: [
                            "Semantic tags describe their content, which is good for SEO and accessibility.",
                            "<code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, and <code>&lt;footer&gt;</code> define the main layout of a page.",
                            "<code>&lt;article&gt;</code> is for self-contained content (like a blog post).",
                            "<code>&lt;section&gt;</code> is for grouping a thematic part of a page."
                        ],
                        quiz: {
                            question: "Which tag should be used to group the main navigation links?",
                            options: [
                                { text: "<code>&lt;div class=\"nav\"&gt;</code>", correct: false },
                                { text: "<code>&lt;section&gt;</code>", correct: false },
                                { text: "<code>&lt;nav&gt;</code>", correct: true }
                            ]
                        }
                    }
                ]
            }
        ]
    },
    {
        id: 2,
        title: "Accessible CSS Patterns",
        description: "Understand how to style websites for everyone.",
        image: "data:image/jpeg;base64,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",
        altText: "A notebook with CSS properties written in it.",
        modules: [
            {
                moduleId: "css-m1",
                title: "Module 1: CSS Foundations",
                lessons: [
                    {
                        lessonId: "css-1-1",
                        title: "What is CSS?",
                        videoUrl: "https://www.youtube.com/embed/AGDDdsiZ0Ko",
                        transcript: `
                            <p>CSS stands for <b>Cascading Style Sheets</b>. It is the language we use to style an HTML document.</p>
                            <p>CSS describes how HTML elements should be displayed on screen, paper, or in other media.</p>
                            <p>CSS can be added to HTML in three ways:</p>
                            <ul>
                                <li><b>Inline</b> - using the <code>style</code> attribute inside HTML elements.</li>
                                <li><b>Internal</b> - using a <code>&lt;style&gt;</code> element in the <code>&lt;head&gt;</code> section.</li>
                                <li><b>External</b> - using an external <code>.css</code> file linked in the <code>&lt;head&gt;</code>. (Best practice!)</li>
                            </ul>
                        `,
                        pointsToRemember: [
                            "CSS stands for <b>Cascading Style Sheets</b>.",
                            "It is used to style and lay out web pages.",
                            "<b>External</b> stylesheets (<code>.css</code> files) are the best practice for organization."
                        ],
                        quiz: {
                            question: "What does CSS stand for?",
                            options: [
                                { text: "Cascading Style Sheets", correct: true },
                                { text: "Creative Style Software", correct: false },
                                { text: "Computer Style Sheets", correct: false }
                            ]
                        }
                    },
                    {
                        lessonId: "css-1-2",
                        title: "Selectors, Properties & Values",
                        videoUrl: "https://www.youtube.com/embed/ZNskBxLVOfs",
                        transcript: `
                            <p>A CSS rule consists of a <b>selector</b> and a <b>declaration block</b>.</p>
                            <p>The selector points to the HTML element you want to style.</p>
                            <p>The declaration block contains one or more declarations separated by semicolons.</p>
                            <p>Each declaration includes a CSS <b>property</b> name and a <b>value</b>, separated by a colon.</p>
                            <pre><code>p {
    color: red;
    font-size: 16px;
}</code></pre>
                            <ul>
                                <li><code>p</code> is the selector.</li>
                                <li><code>{ color: red; ... }</code> is the declaration block.</li>
                                <li><code>color</code> is the property.</li>
                                <li><code>red</code> is the value.</li>
                            </ul>
                        `,
                        pointsToRemember: [
                            "A CSS rule has a <b>selector</b> (e.g., <code>h1</code>, <code>.my-class</code>) and a <b>declaration block</b> (<code>{ ... }</code>).",
                            "Declarations are <b>property: value</b> pairs (e.g., <code>font-size: 20px;</code>)."
                        ],
                        quiz: {
                            question: "In <code>h1 { color: blue; }</code>, what is <code>color</code>?",
                            options: [
                                { text: "Selector", correct: false },
                                { text: "Property", correct: true },
                                { text: "Value", correct: false }
                            ]
                        }
                    },
                    {
                        lessonId: "css-1-3",
                        title: "The Box Model",
                        videoUrl: "https://www.youtube.com/embed/qvx2SZzoqqQ",
                        transcript: `
                            <p>All HTML elements can be considered as boxes. In CSS, the term "box model" is used when talking about design and layout.</p>
                            <p>The CSS box model is essentially a box that wraps around every HTML element. It consists of:</p>
                            <ul>
                                <li><b>Content</b> - The content of the box, where text and images appear.</li>
                                <li><b>Padding</b> - Clear space around the content, *inside* the border.</li>
                                <li><b>Border</b> - A border that goes around the padding and content.</li>
                                <li><b>Margin</b> - Clear space *outside* the border, separating it from other elements.</li>
                            </ul>
                        `,
                        pointsToRemember: [
                            "All HTML elements are boxes.",
                            "The Box Model (from inside-out): <b>Content</b> -> <b>Padding</b> -> <b>Border</b> -> <b>Margin</b>.",
                            "<b>Padding</b> is the space *inside* the border.",
                            "<b>Margin</b> is the space *outside* the border."
                        ],
                        quiz: {
                            question: "Which property adds space *inside* an element's border?",
                            options: [
                                { text: "<code>margin</code>", correct: false },
                                { text: "<code>padding</code>", correct: true },
                                { text: "<code>border</code>", correct: false }
                            ]
                        }
                    }
                ]
            },
            {
                moduleId: "css-m2",
                title: "Module 2: Accessibility (A11y)",
                lessons: [
                    {
                        lessonId: "css-2-1",
                        title: "Intro to Web Accessibility (A11y)",
                        videoUrl: "https://www.youtube.com/embed/nUBpmGHxDro",
                        transcript: `
                            <p>Web Accessibility (often shortened to <b>a11y</b>) is the practice of designing and developing websites and applications that can be used by everyone, regardless of disability.</p>
                            <p>This includes people with:</p>
                            <ul>
                                <li>Visual impairments (e.g., blindness, low vision, color blindness)</li>
                                <li>Motor impairments (e.g., inability to use a mouse)</li>
                                <li>Auditory impairments (e.g., deafness)</li>
                                <li>Cognitive impairments (e.g., dyslexia)</li>
                            </ul>
                            <p><b>Semantic HTML</b> is the foundation of an accessible website.</p>
                        `,
                        pointsToRemember: [
                            "Accessibility (<b>a11y</b>) means designing websites for *all* users, including those with disabilities.",
                            "This benefits users with visual, motor, auditory, and cognitive impairments.",
                            "Using correct, semantic HTML (like <code>&lt;nav&gt;</code>, <code>&lt;button&gt;</code>) is the most important step."
                        ],
                        quiz: {
                            question: "What is the primary goal of web accessibility?",
                            options: [
                                { text: "To make websites load faster.", correct: false },
                                { text: "To make websites look better on mobile.", correct: false },
                                { text: "To ensure websites can be used by everyone, regardless of disability.", correct: true }
                            ]
                        }
                    },
                    {
                        lessonId: "css-2-2",
                        title: "Writing Accessible CSS",
                        videoUrl: "https://www.youtube.com/embed/3rcCKeY2rPU",
                        transcript: `
                            <p>CSS plays a crucial role in accessibility.</p>
                            <p>Key considerations:</p>
                            <ul>
                                <li><b>Color Contrast:</b> Text must have sufficient contrast with its background. Use online tools to check this.</li>
                                <li><b>Focus States:</b> Always provide a clear <code>:focus</code> style for links, buttons, and inputs. This is how keyboard-only users see where they are on the page.</li>
                                <li><b>Font Size:</b> Use relative units like <code>rem</code> or <code>em</code> for font size, not <code>px</code>, so users can scale the text.</li>
                                <li><b>Hiding Content:</b> Do not use <code>display: none</code> or <code>visibility: hidden</code> for content that screen readers should access. Use a "visually-hidden" class instead.</li>
                            </ul>
                        `,
                        pointsToRemember: [
                            "Ensure high <b>color contrast</b> between text and background.",
                            "Always style the <b><code>:focus</code></b> state for keyboard users.",
                            "Use relative units (<code>rem</code>, <code>em</code>) for <code>font-size</code>.",
                            "Hide content from screen readers and sighted users differently if needed."
                        ],
                        quiz: {
                            question: "Why is styling the <code>:focus</code> state important?",
                            options: [
                                { text: "It makes the site look more colorful.", correct: false },
                                { text: "It helps keyboard-only users see where they are on the page.", correct: true },
                                { text: "It is required for all CSS to work.", correct: false }
                            ]
                        }
                    }
                ]
            }
        ]
    },
    {
        id: 3,
        title: "JavaScript for Beginners",
        description: "Bring your web pages to life with interaction.",
        image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzk5Mzh8MHwxfGFsbHx8fHx8fHx8fDE3MzAyODcxODd8&ixlib=rb-4.0.3&q=80&w=1080",
        altText: "JavaScript code on a monitor.",
        lessonPage: "#"
    },
    {
        id: 4,
        title: "Advanced JavaScript: ES6+",
        description: "Master modern JavaScript features like Promises and async/await.",
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzk5Mzh8MHwxfGFsbHx8fHx8fHx8fDE3MzAyODcyMTh8&ixlib=rb-4.0.3&q=80&w=1080",
        altText: "A complex JavaScript function on a screen.",
        lessonPage: "#"
    },
    {
        id: 5,
        title: "React Framework",
        description: "Build powerful, component-based user interfaces with React.",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzk5Mzh8MHwxfGFsbHx8fHx8fHx8fDE3MzAyODcyNDZ8&ixlib-rb-4.0.3&q=80&w=1080",
        altText: "The React logo spinning on a blue background.",
        lessonPage: "#"
    },
    {
        id: 6,
        title: "Node.js Server Development",
        description: "Learn to build fast and scalable backend applications.",
        image: "https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzk5Mzh8MHwxfGFsbHx8fHx8fHx8fDE3MzAyODcyNjl8&ixlib-rb-4.0.3&q=80&w=1080",
        altText: "The Node.js logo on a server diagram.",
        lessonPage: "#"
    },
    {
        id: 7,
        title: "Introduction to SQL",
        description: "Understand relational databases and how to query them.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzk5Mzh8MHwxfGFsbHx8fHx8fHx8fDE3MzAyODczMDZ8&ixlib=rb-4.0.3&q=80&w=1080",
        altText: "A database table with rows and columns.",
        lessonPage: "#"
    },
    {
        id: 8,
        title: "Python for Data Science",
        description: "Use Python, Pandas, and Matplotlib to analyze data.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzk5Mzh8MHwxfGFsbHx8fHx8fHx8fDE3MzAyODczMzh8&ixlib-rb-4.0.3&q=80&w=1Top-Level1080",
        altText: "A colorful data visualization graph.",
        lessonPage: "#"
    },
    {
        id: 9,
        title: "UI/UX Design Fundamentals",
        description: "Learn the principles of user-centric design and prototyping.",
        image: "data:image/jpeg;base64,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",
        altText: "A design wireframe on a sketchpad.",
        lessonPage: "#"
    },
    {
        id: 10,
        title: "Git & GitHub Crash Course",
        description: "Master version control for collaborative projects.",
        image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzk5Mzh8MHwxfGFsbHx8fHx8fHx8fDE3MzAyODczOTB8&ixlib-rb-4.0.3&q=80&w=1080",
        altText: "The GitHub Octocat mascot.",
        lessonPage: "#"
    }
];
// --- NEW: Daily Challenge Question Bank ---
const dailyChallenges = [
    {
        id: "dc1",
        question: "Which CSS property adds space *inside* an element's border?",
        options: ["margin", "padding", "border-spacing"],
        answer: "padding"
    },
    {
        id: "dc2",
        question: "Which HTML tag is used to define the most important heading?",
        options: ["<h6>", "<h1>", "<heading>"],
        answer: "<h1>"
    },
    {
        id: "dc3",
        question: "What does the <a> tag in HTML define?",
        options: ["An article", "A list", "A hyperlink"],
        answer: "A hyperlink"
    },
    {
        id: "dc4",
        question: "Which HTML attribute specifies alternate text for an image?",
        options: ["alt", "src", "title"],
        answer: "alt"
    },
    {
        id: "dc5",
        question: "In CSS, how do you select an element with an id of 'header'?",
        options: [".header", "#header", "header"],
        answer: "#header"
    },
    {
        id: "dc6",
        question: "Which tag is used for a numbered list?",
        options: ["<ul>", "<li>", "<ol>"],
        answer: "<ol>"
    }
];