import React, { useState, useEffect, useRef } from "react";
import { 
  BookOpen, 
  FileText, 
  Moon, 
  Sun, 
  Smartphone, 
  Tablet, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Minus, 
  Check, 
  Copy, 
  RotateCcw, 
  Sparkles,
  Search,
  BookMarked,
  Sliders,
  Type,
  Maximize2,
  Upload
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import * as pdfjsLib from "pdfjs-dist";

// Configure pdfjs worker to run seamlessly in any browser or sandbox
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version || "6.0.227"}/build/pdf.worker.min.mjs`;

// Classic literature sample texts for instant simulation
const SAMPLERS = {
  alice: {
    title: "Alice in Wonderland",
    author: "Lewis Carroll",
    excerpt: `Down the Rabbit-Hole

Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, "and what is the use of a book," thought Alice "without pictures or conversations?"

So she was considering in her own mind (as well as she could, for the hot day made her feel very sleepy and stupid), whether the pleasure of making a daisy-chain would be worth the trouble of getting up and picking the daisies, when suddenly a White Rabbit with pink eyes ran close by her.

There was nothing so very remarkable in that; nor did Alice think it so very much out of the way to hear the Rabbit say to itself, "Oh dear! Oh dear! I shall be late!" (when she thought it over afterwards, it occurred to her that she ought to have wondered at this, but at the time it all seemed quite natural); but when the Rabbit actually took a watch out of its waistcoat-pocket, and looked at it, and then hurried on, Alice started to her feet, for it flashed across her mind that she had never before seen a rabbit with either a waistcoat-pocket, or a watch to take out of it, and burning with curiosity, she ran across the field after it, and fortunately was just in time to see it pop down a large rabbit-hole under the hedge.

In another moment down went Alice after it, never once considering how in the world she was to get out again.

The rabbit-hole went straight on like a tunnel for some way, and then dipped suddenly down, so suddenly that Alice had not a moment to think about stopping herself before she found herself falling down a very deep well.`
  },
  gatsby: {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    excerpt: `Chapter 1

In my younger and more vulnerable years my father gave me some advice that I've been turning over in my mind ever since.

"Whenever you feel like criticizing any one," he told me, "just remember that all the people in this world haven't had the advantages that you've had."

He didn't say any more, but we've always been unusually communicative in a reserved way, and I understood that he meant a great deal more than that. In consequence, I'm inclined to reserve all judgments, a habit which has opened up many curious natures to me and also made me the victim of not a few veteran bores. The abnormal mind is quick to detect and attach itself to this quality when it appears in a normal person, and so it came about that in college I was unjustly accused of being a politician, because I was privy to the secret griefs of wild, unknown men. Most of the confidences were unsought—frequently I have feigned sleep, preoccupation, or a hostile levity when I realized by some unmistakable sign that an intimate revelation was quivering on the horizon; for the intimate revelations of young men, or at least the terms in which they express them, are usually plagiaristic and marred by obvious suppressions. Reserving judgments is a matter of infinite hope.`
  },
  odyssey: {
    title: "The Odyssey",
    author: "Homer",
    excerpt: `Book I

Sing to me of the man, Muse, the man of twists and turns
driven time and again off course, once he had plundered
the hallowed heights of Troy.
Many cities of men he saw and learned their minds,
many pains he suffered, battling on the open sea,
fighting to save his life, to bring his comrades home.
But he could not save them from disaster, hard as he strove—
the recklessness of their own ways destroyed them all,
the blind fools, they devoured the cattle of the Sun
and the Sungod wiped from sight the day of their return.
Launch out on his story, Muse, daughter of Zeus,
start from where you will—sing for our time too.

All the rest, all the remaining warriors who had fled
grim death, were safe at home, escaped the wars and waves.
But one alone, still hungering for his home and wife,
the queenly nymph Calypso, a goddess in her own right,
held him deep in her arching caverns, craving him for a husband.`
  }
};

// Complete copyable Kotlin Source Code files mapping KMP layout
const KOTLIN_SOURCES = {
  "build.gradle.kts": `plugins {
    alias(libs.plugins.kotlinMultiplatform)
    alias(libs.plugins.androidApplication)
    alias(libs.plugins.compose.compiler)
    alias(libs.plugins.composeMultiplatform)
}

kotlin {
    androidTarget {
        compilerOptions {
            jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_11)
        }
    }
    
    listOf(
        iosX64(),
        iosArm64(),
        iosSimulatorArm64()
    ).forEach { iosTarget ->
        iosTarget.binaries.framework {
            baseName = "ComposeApp"
            isStatic = true
        }
    }
    
    sourceSets {
        commonMain.dependencies {
            implementation(compose.runtime)
            implementation(compose.foundation)
            implementation(compose.material3)
            implementation(compose.ui)
            implementation(compose.components.resources)
            
            // ViewModel and Navigation for Compose Multiplatform (KMP ready)
            implementation("org.jetbrains.androidx.lifecycle:lifecycle-viewmodel-compose:2.8.0")
            implementation("org.jetbrains.androidx.navigation:navigation-compose:2.8.0-alpha08")
        }
        
        androidMain.dependencies {
            implementation(libs.androidx.activity.compose)
        }
    }
}

android {
    namespace = "com.kmp.bookreader"
    compileSdk = 34
    defaultConfig {
        applicationId = "com.kmp.bookreader"
        minSdk = 24
        targetSdk = 34
        versionCode = 1
        versionName = "1.0"
    }
}`,

  "Pagination.kt": `package com.kmp.bookreader.util

/**
 * Utility for formatting and paginating raw text into discrete pages
 * without breaking words in half.
 */
object PaginationUtils {

    /**
     * Splits a raw string into a list of pages.
     * 
     * @param text The raw book text.
     * @param charsPerPage Target number of characters per page.
     * @return List of page strings.
     */
    fun paginateText(text: String, charsPerPage: Int): List<String> {
        if (text.isBlank()) return listOf("")
        
        val pages = mutableListOf<String>()
        var currentIndex = 0
        val length = text.length
        
        // Ensure character bounds are reasonable
        val actualTarget = charsPerPage.coerceAtLeast(100)

        while (currentIndex < length) {
            // Calculate safety limits
            var endBoundary = (currentIndex + actualTarget).coerceAtMost(length)
            
            if (endBoundary < length) {
                // Look backwards for a whitespace character to prevent word-splitting
                var lastSpace = endBoundary
                while (lastSpace > currentIndex && !text[lastSpace].isWhitespace()) {
                    lastSpace--
                }
                
                // If space found within 75% of target page size, break there!
                // This keeps pages clean and prevents ugly micro-trailing strings.
                if (lastSpace > currentIndex + (actualTarget * 0.75)) {
                    endBoundary = lastSpace
                }
            }
            
            val pageContent = text.substring(currentIndex, endBoundary).trim()
            if (pageContent.isNotEmpty()) {
                pages.add(pageContent)
            }
            
            currentIndex = endBoundary
            
            // Consume leading white space so subsequent page starts cleanly
            while (currentIndex < length && text[currentIndex].isWhitespace()) {
                currentIndex++
            }
        }
        
        return if (pages.isEmpty()) listOf("") else pages
    }

    /**
     * ADVANCED EXPERT TIP: Dynamically measuring layouts in Compose Multiplatform.
     * In full production systems, you can inject a Compose [TextMeasurer] to calculate text height:
     * 
     * @Composable
     * fun rememberDynamicPagination(text: String, textStyle: TextStyle, containerHeightPx: Float): List<String> {
     *     val textMeasurer = rememberTextMeasurer()
     *     return remember(text, textStyle, containerHeightPx) {
     *         // Loop through string, layout with textMeasurer, take maximum characters that fit container
     *     }
     * }
     */
}`,

  "Theme.kt": `package com.kmp.bookreader.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

// Paper/Sepia style Light Suite for eye comfort and Kindle parity
private val KindleLightColors = lightColorScheme(
    primary = Color(0xFF2C2C2C),
    onPrimary = Color(0xFFFFFFFF),
    background = Color(0xFFFAF6EE), // Warm paper-like sepia tone
    onBackground = Color(0xFF1E1E1E), // Soft charcoal gray
    surface = Color(0xFFF5EEE0),
    onSurface = Color(0xFF2E2E2E),
    secondary = Color(0xFF5F5140),
    onSecondary = Color(0xFFFFFFFF)
)

// High-comfort Dark Suite for low light
private val KindleDarkColors = darkColorScheme(
    primary = Color(0xFFE0E0E0),
    onPrimary = Color(0xFF121212),
    background = Color(0xFF121212), // Dark ambient gray
    onBackground = Color(0xFFE5E5E5), // Clean off-white
    surface = Color(0xFF222222),
    onSurface = Color(0xFFDCDCDA),
    secondary = Color(0xFFB0A496),
    onSecondary = Color(0xFF161616)
)

@Composable
fun KindleBookReaderTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    val colors = if (darkTheme) KindleDarkColors else KindleLightColors

    MaterialTheme(
        colorScheme = colors,
        content = content
    )
}`,

  "App.kt": `package com.kmp.bookreader

import androidx.compose.runtime.*
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.kmp.bookreader.theme.KindleBookReaderTheme
import com.kmp.bookreader.ui.InputScreen
import com.kmp.bookreader.ui.ReaderScreen
import com.kmp.bookreader.util.PaginationUtils
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

class BookViewModel : ViewModel() {
    private val _rawText = MutableStateFlow("")
    val rawText: StateFlow<String> = _rawText.asStateFlow()

    private val _pages = MutableStateFlow<List<String>>(listOf())
    val pages: StateFlow<List<String>> = _pages.asStateFlow()

    private val _currentPage = MutableStateFlow(0)
    val currentPage: StateFlow<Int> = _currentPage.asStateFlow()

    private val _isDarkTheme = MutableStateFlow(false)
    val isDarkTheme: StateFlow<Boolean> = _isDarkTheme.asStateFlow()

    fun updateRawText(text: String, charsPerPage: Int = 800) {
        _rawText.value = text
        _pages.value = PaginationUtils.paginateText(text, charsPerPage = charsPerPage)
        _currentPage.value = 0
    }

    fun setCurrentPage(index: Int) {
        if (index in 0 until _pages.value.size) {
            _currentPage.value = index
        }
    }

    fun toggleTheme() {
        _isDarkTheme.value = !_isDarkTheme.value
    }
}

@Composable
fun App() {
    val viewModel: BookViewModel = viewModel()
    val isDarkTheme by viewModel.isDarkTheme.collectAsState()
    val navController = rememberNavController()

    KindleBookReaderTheme(darkTheme = isDarkTheme) {
        NavHost(
            navController = navController,
            startDestination = "input_screen"
        ) {
            composable("input_screen") {
                InputScreen(
                    viewModel = viewModel,
                    onNavigateToReader = {
                        navController.navigate("reader_screen")
                    }
                )
            }
            
            composable("reader_screen") {
                ReaderScreen(
                    viewModel = viewModel,
                    onNavigateBack = {
                        navController.popBackStack()
                    }
                )
            }
        }
    }
}`,

  "InputScreen.kt": `package com.kmp.bookreader.ui

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.kmp.bookreader.BookViewModel

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun InputScreen(
    viewModel: BookViewModel,
    onNavigateToReader: () -> Unit
) {
    var textInput by remember { mutableStateOf("") }
    
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("KMP Book Creator") }
            )
        }
    ) { paddingValues ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(paddingValues)
                .padding(24.dp),
            verticalArrangement = Arrangement.Center,
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text(
                text = "Paste text below to format into clean Kindle-like pages.",
                fontSize = 16.sp,
                color = MaterialTheme.colorScheme.onBackground.copy(alpha = 0.8f),
                modifier = Modifier.padding(bottom = 24.dp)
            )

            OutlinedTextField(
                value = textInput,
                onValueChange = { textInput = it },
                label = { Text("Book Manuscript") },
                placeholder = { Text("Once upon a time...") },
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(0.6f),
                maxLines = 15
            )

            Spacer(modifier = Modifier.height(24.dp))

            Button(
                onClick = {
                    if (textInput.isNotBlank()) {
                        viewModel.updateRawText(textInput)
                        onNavigateToReader()
                    }
                },
                enabled = textInput.isNotBlank(),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(50.dp)
            ) {
                Text("Start Reading", fontSize = 16.sp)
            }
        }
    }
}`,

  "ReaderScreen.kt": `package com.kmp.bookreader.ui

import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material.icons.filled.Brightness4
import androidx.compose.material.icons.filled.Brightness7
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.kmp.bookreader.BookViewModel
import kotlin.math.absoluteValue

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ReaderScreen(
    viewModel: BookViewModel,
    onNavigateBack: () -> Unit
) {
    val pages by viewModel.pages.collectAsState()
    val currentPage by viewModel.currentPage.collectAsState()
    val isDarkTheme by viewModel.isDarkTheme.collectAsState()
    
    var showJumpDialog by remember { mutableStateOf(false) }
    var jumpPageInput by remember { mutableStateOf("") }
    
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Kindle Reader Pro") },
                navigationIcon = {
                    IconButton(onClick = onNavigateBack) {
                        Icon(Icons.Default.ArrowBack, contentDescription = "Back")
                    }
                },
                actions = {
                    IconButton(onClick = { viewModel.toggleTheme() }) {
                        Icon(
                            imageVector = if (isDarkTheme) Icons.Default.Brightness7 else Icons.Default.Brightness4,
                            contentDescription = "Toggle Contrast"
                        )
                    }
                }
            )
        }
    ) { paddingValues ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(paddingValues)
                .padding(16.dp),
            verticalArrangement = Arrangement.SpaceBetween
        ) {
            val totalPages = pages.size
            val currentPageContent = if (totalPages > 0) pages[currentPage] else "Empty book."

            // Drag/Gesture area
            Box(
                modifier = Modifier
                    .weight(1f)
                    .fillWidth()
                    .pointerInput(Unit) {
                        var totalDragX = 0f
                        detectDragGestures(
                            onDragStart = { totalDragX = 0f },
                            onDragEnd = {
                                if (totalDragX.absoluteValue > 100f) {
                                    if (totalDragX < 0) {
                                        if (currentPage < totalPages - 1) {
                                            viewModel.setCurrentPage(currentPage + 1)
                                        }
                                    } else {
                                        if (currentPage > 0) {
                                            viewModel.setCurrentPage(currentPage - 1)
                                        }
                                    }
                                }
                            },
                            onDrag = { change, dragAmount ->
                                change.consume()
                                totalDragX += dragAmount.x
                            }
                        )
                    }
                    .verticalScroll(rememberScrollState()),
                contentAlignment = Alignment.TopCenter
            ) {
                Text(
                    text = currentPageContent,
                    fontSize = 18.sp,
                    fontFamily = FontFamily.Serif,
                    lineHeight = 28.sp,
                    textAlign = TextAlign.Justify,
                    modifier = Modifier.fillMaxWidth().padding(8.dp)
                )
            }

            // Bottom Navigation Footer
            Column(
                modifier = Modifier.fillMaxWidth(),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                if (totalPages > 1) {
                    Slider(
                        value = currentPage.toFloat(),
                        onValueChange = { viewModel.setCurrentPage(it.toInt()) },
                        valueRange = 0f..(totalPages - 1).toFloat(),
                        steps = if (totalPages > 2) totalPages - 2 else 0,
                    )
                }

                Row(
                    modifier = Modifier.fillMaxWidth().padding(top = 8.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Button(
                        onClick = { viewModel.setCurrentPage(currentPage - 1) },
                        enabled = currentPage > 0
                    ) {
                        Text("Prev")
                    }

                    TextButton(onClick = {
                        jumpPageInput = (currentPage + 1).toString()
                        showJumpDialog = true
                    }) {
                        Text("Page \${currentPage + 1} of \$totalPages")
                    }

                    Button(
                        onClick = { viewModel.setCurrentPage(currentPage + 1) },
                        enabled = currentPage < totalPages - 1
                    ) {
                        Text("Next")
                    }
                }
            }
        }
    }

    if (showJumpDialog) {
        AlertDialog(
            onDismissRequest = { showJumpDialog = false },
            title = { Text("Jump to Page") },
            text = {
                OutlinedTextField(
                    value = jumpPageInput,
                    onValueChange = { jumpPageInput = it },
                    singleLine = true
                )
            },
            confirmButton = {
                TextButton(onClick = {
                    val pageNum = jumpPageInput.toIntOrNull()
                    if (pageNum != null && pageNum in 1..pages.size) {
                        viewModel.setCurrentPage(pageNum - 1)
                    }
                    showJumpDialog = false
                }) {
                    Text("Go")
                }
            }
        )
    }
}`
};

// Simple regex syntax highlight for Kotlin code block display
const highlightKotlin = (code: string) => {
  let escaped = code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const keywords = [
    "package", "import", "class", "interface", "object", "fun", "val", "var",
    "private", "public", "internal", "override", "return", "if", "else", "when",
    "for", "while", "in", "until", "is", "as", "null", "true", "false", "this",
    "companion", "by", "init", "constructor", "get", "set"
  ];
  
  const typesAndAnnotations = [
    "String", "Int", "Boolean", "Float", "Double", "List", "MutableList", 
    "StateFlow", "MutableStateFlow", "Composable", "OptIn", "ExperimentalMaterial3Api",
    "Modifier", "ViewModel", "NavController", "BookViewModel", "Color", "ColorScheme", 
    "TopAppBarDefaults", "MaterialTheme", "Scaffold", "Box", "Button", "Text", "Slider", 
    "Row", "Column", "Icons", "IconButton", "OutlinedTextField", "AlertDialog", "TextButton"
  ];

  // 1. Comments
  escaped = escaped.replace(/(\/\/.*)/g, '<span class="text-zinc-500 font-normal italic">$1</span>');
  escaped = escaped.replace(/(\/\*\*[\s\S]*?\*\/)/g, '<span class="text-emerald-600 dark:text-emerald-500 italic">$1</span>');

  // 2. Strings
  escaped = escaped.replace(/("[^"]*")/g, '<span class="text-amber-600 dark:text-amber-400 font-medium">$1</span>');

  // 3. Keywords
  keywords.forEach(kw => {
    const regex = new RegExp(`\\b${kw}\\b`, 'g');
    escaped = escaped.replace(regex, `<span class="text-rose-500 dark:text-rose-400 font-semibold">${kw}</span>`);
  });

  // 4. Types
  typesAndAnnotations.forEach(t => {
    const regex = new RegExp(`\\b${t}\\b`, 'g');
    escaped = escaped.replace(regex, `<span class="text-indigo-500 dark:text-cyan-400 font-medium">${t}</span>`);
  });

  // 5. Function/Constructor calls
  escaped = escaped.replace(/(\w+)(?=\s*\()/g, '<span class="text-blue-500 dark:text-blue-300">$1</span>');

  return { __html: escaped };
};

export default function App() {
  // Simulator State
  const [inputText, setInputText] = useState<string>(SAMPLERS.alice.excerpt);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [isSimulatorDark, setIsSimulatorDark] = useState<boolean>(false);
  const [isReaderActive, setIsReaderActive] = useState<boolean>(false);
  
  // Custom reading configurations for interactive playground
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(3); // 1 = Tiny, 2 = Small, 3 = Medium, 4 = Large, 5 = X-Large
  const [fontFamily, setFontFamily] = useState<"serif" | "sans" | "mono">("serif");
  const [marginSize, setMarginSize] = useState<"narrow" | "normal" | "wide">("normal");
  const [isContinuous, setIsContinuous] = useState<boolean>(true);
  
  // Responsive Dual-Page state for desktop & tablet spread layout
  const [isTwoPageMode, setIsTwoPageMode] = useState<boolean>(
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const handleResize = () => {
      setIsTwoPageMode(window.innerWidth >= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Align current page reading index to even page spread start if switching to 2-page mode
  useEffect(() => {
    if (isTwoPageMode) {
      setCurrentPage((prev) => {
        const aligned = prev - (prev % 2);
        return isNaN(aligned) || aligned < 0 ? 0 : aligned;
      });
    }
  }, [isTwoPageMode]);
  
  // Dialog
  const [showJumpInput, setShowJumpInput] = useState<boolean>(false);
  const [jumpPageStr, setJumpPageStr] = useState<string>("");

  // Source Code Tab selection
  const [activeTab, setActiveTab] = useState<keyof typeof KOTLIN_SOURCES>("Pagination.kt");
  const [copiedState, setCopiedState] = useState<boolean>(false);

  // Stats calculation
  const totalCharacters = inputText.length;
  const totalWords = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;

  // Font Size Levels config mapped to safe Tailwind font class sizes and character page boundaries
  const FONT_SIZE_LEVELS = [
    { level: 1, sizeLabel: "12px", className: "text-xs leading-relaxed", charLimit: 1000, label: "Tiny" },
    { level: 2, sizeLabel: "14px", className: "text-sm leading-relaxed", charLimit: 800, label: "Small" },
    { level: 3, sizeLabel: "16px", className: "text-base leading-relaxed", charLimit: 650, label: "Medium" },
    { level: 4, sizeLabel: "18px", className: "text-lg leading-relaxed", charLimit: 500, label: "Large" },
    { level: 5, sizeLabel: "20px", className: "text-xl leading-relaxed", charLimit: 380, label: "X-Large" },
  ];

  const currentFontConfig = FONT_SIZE_LEVELS.find((f) => f.level === fontSizeLevel) || FONT_SIZE_LEVELS[2];
  const targetChars = currentFontConfig.charLimit;

  // Dynamic Pagination Logic (aligns precisely with KMP PaginationUtils layout)
  const [pages, setPages] = useState<string[]>([]);
  const [isParsingFile, setIsParsingFile] = useState<boolean>(false);
  const [parseProgress, setParseProgress] = useState<string>("");
  const [isDragging, setIsDragging] = useState<boolean>(false);

  useEffect(() => {
    if (!inputText || inputText.trim() === "") {
      setPages(["No text loaded. Please paste text or upload a file to begin."]);
      return;
    }

    const calculatedPages: string[] = [];
    let currentIndex = 0;
    const length = inputText.length;

    // Robust regex to detect chapters/books/sections/markdown headings
    const chapterRegex = /\r?\n\s*(?:(?:Chapter|CHAPTER|Book|BOOK|Part|PART|Act|ACT|Section|SECTION|Chapter\s+\d+|CHAPTER\s+[A-Z0-9]+)\b|#+\s+(?:Chapter|CHAPTER|Book|BOOK|Part|PART|Act|ACT|Section|SECTION|(?:\d+)))\b/gi;

    while (currentIndex < length) {
      let endBoundary = Math.min(currentIndex + targetChars, length);
      
      if (endBoundary < length) {
        const segmentText = inputText.substring(currentIndex, endBoundary);
        
        // Find last sentence boundary (. ! ? followed by quote and/or space/newline)
        // Also capture trailing spaces to include in the current page
        const sentenceRegex = /[.!?][”"']?(?=\s|\r|\n)/g;
        let lastSentenceMatch = -1;
        let matchResult;
        
        while ((matchResult = sentenceRegex.exec(segmentText)) !== null) {
          // Include the punctuation and look for following space characters to capture
          let endIndex = matchResult.index + matchResult[0].length;
          // Capture trailing spaces in the segment to avoid them clipping into the next page
          while (endIndex < segmentText.length && /\s/.test(segmentText[endIndex])) {
            endIndex++;
          }
          lastSentenceMatch = endIndex;
        }

        // If we found a valid sentence boundary that takes up at least 30% of our capacity, break the page there!
        if (lastSentenceMatch > targetChars * 0.3) {
          endBoundary = currentIndex + lastSentenceMatch;
        } else {
          // Fallback: Look backwards to find a safe space/newline to prevent word splitting
          let lastSpace = endBoundary;
          while (lastSpace > currentIndex && !/\s/.test(inputText[lastSpace])) {
            lastSpace--;
          }
          
          if (lastSpace > currentIndex + (targetChars * 0.6)) {
            endBoundary = lastSpace;
          }
        }
      }
      
      // ALIGN TO CHAPTER BOUNDARY:
      // If there's a chapter heading coming up within the middle of our prospective page,
      // truncate the page right before the chapter begins so it is aligned to the top of the next page!
      const segment = inputText.substring(currentIndex, endBoundary);
      chapterRegex.lastIndex = 0;
      let match;
      let firstChapterBreakInMiddle = -1;

      while ((match = chapterRegex.exec(segment)) !== null) {
        // If the chapter heading is found mid-page (after character 15), trigger truncation
        if (match.index > 15) {
          firstChapterBreakInMiddle = currentIndex + match.index;
          break;
        }
      }

      if (firstChapterBreakInMiddle !== -1) {
        endBoundary = firstChapterBreakInMiddle;
      }

      const pageText = inputText.substring(currentIndex, endBoundary).trim();
      if (pageText.length > 0) {
        calculatedPages.push(pageText);
      }
      
      currentIndex = endBoundary;
      // Skip any extra spacing or newlines
      while (currentIndex < length && /\s/.test(inputText[currentIndex])) {
        currentIndex++;
      }
    }

    const finalPages = calculatedPages.length > 0 ? calculatedPages : ["No pages calculated."];
    setPages(finalPages);

    // Keep page index bounded if page count shrinks
    if (currentPage >= finalPages.length) {
      setCurrentPage(Math.max(0, finalPages.length - 1));
    }
  }, [inputText, targetChars, fontSizeLevel]);

  // Arrow & Navigation Keydown Listeners for pure immersive reading
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isReaderActive) return;

      // Skip navigation triggers if cursor is inside typing fields
      const activeEl = document.activeElement;
      if (activeEl && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA" || activeEl.getAttribute("contenteditable") === "true")) {
        return;
      }

      if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        if (isTwoPageMode) {
          setCurrentPage((prev) => (prev >= 2 ? prev - 2 : 0));
        } else {
          setCurrentPage((prev) => (prev > 0 ? prev - 1 : 0));
        }
      } else if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        if (isTwoPageMode) {
          setCurrentPage((prev) => (prev + 2 < pages.length ? prev + 2 : prev));
        } else {
          setCurrentPage((prev) => (prev < pages.length - 1 ? prev + 1 : prev));
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isReaderActive, isTwoPageMode, pages.length]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(KOTLIN_SOURCES[activeTab]);
    setCopiedState(true);
    setTimeout(() => setCopiedState(false), 2000);
  };

  const loadPreset = (key: keyof typeof SAMPLERS) => {
    setInputText(SAMPLERS[key].excerpt);
    setCurrentPage(0);
  };

  const handleJumpToGo = (e: React.FormEvent) => {
    e.preventDefault();
    const target = parseInt(jumpPageStr, 10);
    if (!isNaN(target) && target >= 1 && target <= pages.length) {
      setCurrentPage(target - 1);
      setShowJumpInput(false);
    }
  };

  // PDF & Text file handling
  const handleFileChange = async (file: File) => {
    if (!file) return;
    setIsParsingFile(true);
    setParseProgress("Reading file byte array...");

    try {
      if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
        setParseProgress("Contacting PDF structures...");
        const arrayBuffer = await file.arrayBuffer();
        const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
        
        loadingTask.onProgress = (progressData: any) => {
          if (progressData.total > 0) {
            const pct = Math.round((progressData.loaded / progressData.total) * 100);
            setParseProgress(`Streaming PDF blocks: ${pct}%`);
          }
        };

        const pdf = await loadingTask.promise;
        let extractedText = "";

        for (let i = 1; i <= pdf.numPages; i++) {
          setParseProgress(`Extracting page ${i} of ${pdf.numPages}...`);
          const page = await pdf.getPage(i);
          const pdfTextContent = await page.getTextContent();
          
          const pageStrings = pdfTextContent.items
            .map((item: any) => item.str)
            .join(" ");

          extractedText += pageStrings + "\n\n";
        }

        const trimmedText = extractedText.trim();
        if (trimmedText) {
          setInputText(trimmedText);
          setCurrentPage(0);
          setIsReaderActive(true);
        } else {
          alert("We couldn't extract any readable text elements from this PDF document.");
        }
      } else {
        setParseProgress("Loading text content...");
        const rawText = await file.text();
        const trimmedText = rawText.trim();
        if (trimmedText) {
          setInputText(trimmedText);
          setCurrentPage(0);
          setIsReaderActive(true);
        } else {
          alert("This file appears to be empty.");
        }
      }
    } catch (error: any) {
      console.error(error);
      alert(`Unable to parse file. Error: ${error.message || error}`);
    } finally {
      setIsParsingFile(false);
      setParseProgress("");
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileChange(file);
    }
  };

  // Styles map to resemble Kindle custom fonts
  const fontClassMap = {
    serif: "font-serif tracking-normal leading-relaxed text-justify",
    sans: "font-sans tracking-wide leading-relaxed text-left",
    mono: "font-mono tracking-tight leading-loose text-left"
  };

  const marginClassMap = {
    narrow: "px-4",
    normal: "px-8 md:px-10",
    wide: "px-14 md:px-16"
  };

  const textClassMap = {
    sm: "text-xs sm:text-sm",
    md: "text-sm sm:text-base",
    lg: "text-base sm:text-lg",
    xl: "text-lg sm:text-xl"
  };

  const renderPageParagraphs = (pageText: string, isPageShort: boolean = false) => {
    if (!pageText) return null;
    
    let paragraphs: string[] = [];
    if (isContinuous) {
      // Split the text into lines
      const lines = pageText.split(/\r?\n/);
      let currentParagraphLines: string[] = [];

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line === "") {
          // Empty line guarantees a paragraph break
          if (currentParagraphLines.length > 0) {
            paragraphs.push(currentParagraphLines.join(" "));
            currentParagraphLines = [];
          }
          continue;
        }

        if (currentParagraphLines.length === 0) {
          currentParagraphLines.push(line);
        } else {
          const prevLine = currentParagraphLines[currentParagraphLines.length - 1].trim();
          
          // Detect sentence ending punctuation
          const endsWithPunctuation = /[.!?:"”’']$/.test(prevLine);
          // Short previous line indicates headers, dialogue, or manual line breaks
          const isPrevLineShort = prevLine.length < 52;

          if (endsWithPunctuation || isPrevLineShort) {
            // High probability of a real paragraph transition!
            paragraphs.push(currentParagraphLines.join(" "));
            currentParagraphLines = [line];
          } else {
            // Continue assembling the same paragraph
            currentParagraphLines.push(line);
          }
        }
      }

      if (currentParagraphLines.length > 0) {
        paragraphs.push(currentParagraphLines.join(" "));
      }
    } else {
      // Standard split by any single newline to preserve original linebreaks
      paragraphs = pageText
        .split(/\r?\n/)
        .map(p => p.trim())
        .filter(p => p.length > 0);
    }
    
    // Calculate dynamic scaling for short pages
    let customStyle: React.CSSProperties = {
      textIndent: "2rem",
      marginBottom: "1.25rem",
      lineHeight: "1.7"
    };

    if (isPageShort) {
      // Scale up the text size and line height proportionally to the missing text
      const charRatio = currentFontConfig.charLimit / Math.max(1, pageText.length);
      if (charRatio > 1.05 && charRatio <= 2.8) { // If it's more than 2.8x empty, it's just a few words, don't make it insanely huge
        // We dramatically scale the font and spacing to fill the visual bounding box
        const fontScale = Math.min(1.45, 1 + ((charRatio - 1) * 0.8));
        const lineScale = Math.min(2.5, 1.7 + ((charRatio - 1) * 0.7));
        customStyle = {
          ...customStyle,
          fontSize: `${fontScale}em`,
          lineHeight: `${lineScale}`
        };
      }
    }
    
    return paragraphs.map((block, idx) => {
      return (
        <p
          key={idx}
          className="text-justify indent-8 transition-all duration-300"
          style={customStyle}
        >
          {block}
        </p>
      );
    });
  };

  if (isReaderActive) {
    return (
      <div className={`h-screen w-screen flex flex-col transition-colors duration-300 select-none antialiased overflow-hidden ${
        isSimulatorDark 
          ? "bg-[#121212] text-[#E0E0E0]" 
          : "bg-[#FAF6EE] text-zinc-900"
      }`}>
        {/* IMMERSIVE READER CANVASES */}
        <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-10 pt-2 pb-0 flex flex-col justify-between h-full overflow-hidden relative">
          
          {/* IMMERSIVE HEADER */}
          <div className={`flex items-center justify-between py-2.5 border-b select-none ${
            isSimulatorDark ? "border-[#2C2C2E]" : "border-stone-200/80"
          }`}>
            <button 
              onClick={() => setIsReaderActive(false)}
              className="text-[10px] tracking-wider uppercase hover:opacity-80 flex items-center font-bold text-[#A1A1AA]"
            >
              <ChevronLeft className="w-4 h-4 mr-0.5" />
              <span>Exit Setup</span>
            </button>
            
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#A1A1AA] truncate max-w-[170px] flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Immersive Reader Active
            </span>

            <button
              onClick={() => setIsSimulatorDark(!isSimulatorDark)}
              className={`p-1.5 rounded-md transition-colors ${
                isSimulatorDark ? "hover:bg-[#2C2C2E]" : "hover:bg-stone-200"
              }`}
              title="Toggle Contrast"
            >
              {isSimulatorDark ? <Sun className="w-4 h-4 text-orange-400" /> : <Moon className="w-4 h-4 text-stone-700" />}
            </button>
          </div>

          {/* BOOK CONTROLS (Font, Margins, Font Size Slider) */}
          <div className={`py-3.5 border-b flex flex-col md:flex-row md:items-center justify-between gap-3 select-none ${
            isSimulatorDark ? "border-[#2C2C2E]" : "border-stone-200/80"
          }`}>
            <div className="flex flex-wrap items-center gap-4">
              {/* Font family selection */}
              <div className="flex items-center gap-1.5">
                <Type className="w-3.5 h-3.5 opacity-60 text-[#A1A1AA]" />
                <select 
                  value={fontFamily} 
                  onChange={(e: any) => setFontFamily(e.target.value)}
                  className={`bg-transparent focus:outline-none font-semibold cursor-pointer text-[10px] uppercase tracking-wider ${
                    isSimulatorDark ? "text-[#A1A1AA]" : "text-stone-700"
                  }`}
                >
                  <option value="serif" className="text-black bg-white">Serif (Kindle)</option>
                  <option value="sans" className="text-black bg-white">Sans-Serif</option>
                  <option value="mono" className="text-black bg-white font-mono">Consolas Mono</option>
                </select>
              </div>

              {/* Margin size selection */}
              <div className="flex items-center gap-1.5 border-l border-[#2C2C2E]/25 pl-4">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#A1A1AA]">Margins:</span>
                <select 
                  value={marginSize} 
                  onChange={(e: any) => setMarginSize(e.target.value)}
                  className={`bg-transparent focus:outline-none font-semibold cursor-pointer text-[10px] uppercase tracking-wider ${
                    isSimulatorDark ? "text-[#A1A1AA]" : "text-stone-700"
                  }`}
                >
                  <option value="narrow" className="text-black bg-white">Narrow</option>
                  <option value="normal" className="text-black bg-white">Normal</option>
                  <option value="wide" className="text-black bg-white">Wide</option>
                </select>
              </div>

              {/* Paragraph Formatting Mode */}
              <div className="flex items-center gap-1.5 border-l border-[#2C2C2E]/25 pl-4">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#A1A1AA]">Format:</span>
                <select 
                  value={isContinuous ? "continuous" : "literal"} 
                  onChange={(e: any) => setIsContinuous(e.target.value === "continuous")}
                  className={`bg-transparent focus:outline-none font-semibold cursor-pointer text-[10px] uppercase tracking-wider ${
                    isSimulatorDark ? "text-[#A1A1AA]" : "text-stone-700"
                  }`}
                >
                  <option value="continuous" className="text-black bg-white">Continuous</option>
                  <option value="literal" className="text-black bg-white">Original Linebreaks</option>
                </select>
              </div>
            </div>

            {/* Font size adjustment slider */}
            <div className="flex items-center gap-2.5 min-w-[210px]">
              <button 
                onClick={() => {
                  if (fontSizeLevel > 1) setFontSizeLevel(fontSizeLevel - 1);
                }}
                disabled={fontSizeLevel === 1}
                className={`p-1 rounded border disabled:opacity-30 flex items-center justify-center transition ${
                  isSimulatorDark 
                    ? "border-[#2C2C2E] text-[#A1A1AA] hover:bg-[#2C2C2E]" 
                    : "border-stone-300 text-stone-600 hover:bg-stone-200/50"
                }`}
                title="Decrease font size"
              >
                <Minus className="w-3 h-3" />
              </button>

              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={fontSizeLevel}
                onChange={(e) => setFontSizeLevel(parseInt(e.target.value, 10))}
                className={`flex-1 h-1 rounded-lg cursor-pointer ${
                  isSimulatorDark ? "accent-[#A1A1AA] bg-[#2C2C2E]" : "accent-stone-500 bg-stone-300"
                }`}
                title="Font size slider"
              />

              <button 
                onClick={() => {
                  if (fontSizeLevel < 5) setFontSizeLevel(fontSizeLevel + 1);
                }}
                disabled={fontSizeLevel === 5}
                className={`p-1 rounded border disabled:opacity-30 flex items-center justify-center transition ${
                  isSimulatorDark 
                    ? "border-[#2C2C2E] text-[#A1A1AA] hover:bg-[#2C2C2E]" 
                    : "border-stone-300 text-stone-600 hover:bg-stone-200/50"
                }`}
                title="Increase font size"
              >
                <Plus className="w-3 h-3" />
              </button>
              <span className={`text-[10px] uppercase tracking-wider font-bold ${
                isSimulatorDark ? "text-[#A1A1AA]" : "text-stone-600"
              }`}>
                Aa
              </span>
            </div>
          </div>

          {/* PAGES STAGE WITH TWO PAGE MODE / SINGLE PAGE */}
          <div className="flex-1 flex flex-col md:flex-row gap-8 md:gap-11 py-3 select-none relative overflow-hidden">
            
            {/* Left Page (or Single Page) */}
            <div className={`flex-1 flex flex-col justify-between ${marginClassMap[marginSize]} ${fontClassMap[fontFamily]}`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPage}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.18 }}
                  className={`${currentFontConfig.className} min-h-[350px] flex-1 flex flex-col justify-start overflow-hidden`}
                >
                  {renderPageParagraphs(
                    pages[currentPage],
                    pages[currentPage]?.length < targetChars * 0.95
                  )}
                </motion.div>
              </AnimatePresence>
              <div className={`text-[10px] uppercase tracking-wider text-center pt-2 mt-4 font-mono font-bold ${
                isSimulatorDark ? "text-stone-500 border-t border-[#2C2C2E]" : "text-stone-400 border-t border-stone-200/80"
              }`}>
                Page {currentPage + 1}
              </div>
            </div>

            {/* Crease shadow for spread effect */}
            {isTwoPageMode && currentPage + 1 < pages.length && (
              <div className={`hidden md:block w-px relative self-stretch ${
                isSimulatorDark 
                  ? "bg-gradient-to-b from-stone-800/10 via-stone-700/40 to-stone-800/10" 
                  : "bg-gradient-to-b from-stone-200/10 via-stone-400/40 to-stone-200/10"
              }`}>
                <div className="absolute inset-0 -left-1 bg-gradient-to-r from-black/5 to-transparent w-1 pointer-events-none"></div>
                <div className="absolute inset-0 -right-1 bg-gradient-to-l from-black/5 to-transparent w-1 pointer-events-none"></div>
              </div>
            )}

            {/* Right Page (Two page mode only) */}
            {isTwoPageMode && (
              <div className={`flex-1 flex flex-col justify-between ${marginClassMap[marginSize]} ${fontClassMap[fontFamily]}`}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPage + 1}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.18 }}
                    className={`${currentFontConfig.className} min-h-[350px] flex-1 flex flex-col justify-start overflow-hidden`}
                  >
                    {currentPage + 1 < pages.length ? (
                      renderPageParagraphs(
                        pages[currentPage + 1],
                        pages[currentPage + 1]?.length < targetChars * 0.95
                      )
                    ) : (
                      <div className="text-[#8E8E93] italic flex items-center justify-center h-full opacity-50 font-sans text-xs flex-1">
                        End of Manuscript
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
                <div className={`text-[10px] uppercase tracking-wider text-center pt-2 mt-4 font-mono font-bold ${
                  isSimulatorDark ? "text-stone-500 border-t border-[#2C2C2E]" : "text-stone-450 border-t border-stone-200/80"
                }`}>
                  Page {currentPage + 2 <= pages.length ? currentPage + 2 : ""}
                </div>
              </div>
            )}
          </div>

          {/* IMMERSIVE CONTROLS PROGRESS FOOTER */}
          <div className={`border-t py-1.5 px-0.5 mt-auto select-none w-full ${
            isSimulatorDark ? "border-[#2C2C2E]/80" : "border-stone-200/80"
          }`}>
            {pages.length > 1 && (
              <div className="px-2 pb-2">
                <input
                  type="range"
                  min="0"
                  max={pages.length - 1}
                  step={isTwoPageMode ? 2 : 1}
                  value={currentPage}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    setCurrentPage(isTwoPageMode ? val - (val % 2) : val);
                  }}
                  className={`w-full h-1 rounded-lg cursor-pointer ${
                    isSimulatorDark ? "accent-[#A1A1AA] bg-[#2C2C2E]" : "accent-stone-500 bg-stone-300"
                  }`}
                  title="Page progress scrubber"
                />
              </div>
            )}

            <div className="flex items-center justify-between text-xs">
              <button
                onClick={() => {
                  if (isTwoPageMode) {
                    if (currentPage >= 2) setCurrentPage(currentPage - 2);
                  } else {
                    if (currentPage > 0) setCurrentPage(currentPage - 1);
                  }
                }}
                disabled={currentPage === 0}
                className={`p-1 px-3.5 rounded border disabled:opacity-35 transition flex items-center gap-0.5 text-[10px] uppercase font-mono font-bold ${
                  isSimulatorDark 
                    ? "border-[#2C2C2E] text-[#A1A1AA] hover:bg-[#2C2C2E]" 
                    : "border-stone-300 text-stone-600 hover:bg-stone-200"
                }`}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>

              <button
                onClick={() => {
                  setJumpPageStr((currentPage + 1).toString());
                  setShowJumpInput(true);
                }}
                className={`text-[10px] font-mono font-bold uppercase tracking-widest hover:underline px-2.5 py-1 rounded transition ${
                  isSimulatorDark ? "bg-[#2C2C2E] text-[#A1A1AA]" : "bg-stone-200 text-stone-700"
                }`}
                title="Jump inside manuscript"
              >
                {isTwoPageMode ? (
                  <span>
                    Pages {currentPage + 1}-{Math.min(currentPage + 2, pages.length)} of {pages.length}
                  </span>
                ) : (
                  <span>Page {currentPage + 1} of {pages.length}</span>
                )}
              </button>

              <button
                onClick={() => {
                  if (isTwoPageMode) {
                    if (currentPage + 2 < pages.length) setCurrentPage(currentPage + 2);
                  } else {
                    if (currentPage < pages.length - 1) setCurrentPage(currentPage + 1);
                  }
                }}
                disabled={isTwoPageMode ? (currentPage + 2 >= pages.length) : (currentPage === pages.length - 1)}
                className={`p-1 px-3.5 rounded border disabled:opacity-35 transition flex items-center gap-0.5 text-[10px] uppercase font-mono font-bold ${
                  isSimulatorDark 
                    ? "border-[#2C2C2E] text-[#A1A1AA] hover:bg-[#2C2C2E]" 
                    : "border-stone-300 text-stone-600 hover:bg-stone-200"
                }`}
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-[8px] text-center opacity-40 mt-1.5 font-mono uppercase tracking-widest">
              Use left/right arrows, Space, PageUp/Down key binds, or control buttons to navigate pages
            </p>
          </div>

          {/* Page Jump Modal inside immersive mode */}
          {showJumpInput && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-40">
              <form 
                onSubmit={handleJumpToGo}
                className={`w-full max-w-[240px] p-4 rounded-xl border text-left shadow-xl ${
                  isSimulatorDark ? "bg-[#121212] border-[#2C2C2E] text-[#E0E0E0]" : "bg-white border-stone-250 text-stone-900"
                }`}
              >
                <h4 className="font-bold text-[10px] uppercase tracking-wider text-[#A1A1AA] mb-1">Jump to Page</h4>
                <p className="text-[9px] opacity-75 mb-3 text-[#8E8E93]">Enter page between 1 and {pages.length}</p>
                
                <input
                  type="number"
                  min="1"
                  max={pages.length}
                  value={jumpPageStr}
                  onChange={(e) => setJumpPageStr(e.target.value)}
                  ref={(input) => input && input.focus()}
                  className={`w-full px-2.5 py-1.5 text-xs rounded border focus:outline-none mb-3 ${
                    isSimulatorDark ? "border-[#2C2C2E] bg-[#121212] text-[#E0E0E0]" : "border-stone-300 bg-stone-100 text-stone-850"
                  }`}
                  placeholder="Page #"
                />

                <div className="flex gap-2 justify-end text-[10px] font-bold uppercase tracking-wider">
                  <button
                    type="button"
                    onClick={() => setShowJumpInput(false)}
                    className={`px-2.5 py-1 rounded ${isSimulatorDark ? "bg-[#2C2C2E] text-[#A1A1AA]" : "bg-stone-150 text-stone-600"}`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={`px-3 py-1 rounded ${isSimulatorDark ? "bg-white text-black" : "bg-stone-800 text-white"}`}
                  >
                    Go
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>
      </div>
    );
  }

  // STANDARD SETUP WORKSPACE
  return (
    <div className="min-h-screen bg-[#121212] text-[#E0E0E0] flex flex-col font-sans select-none antialiased">
      {/* Primary Header */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-[#2C2C2E] bg-[#121212]">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#2C2C2E] rounded-md text-[#A1A1AA] border border-[#48484A]">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-wider text-[#F2F2F7] uppercase">
              Reader Pro
            </h1>
            <p className="text-[10px] text-[#8E8E93] tracking-widest uppercase mt-0.5">
              Interactive Pixel-Perfect E-Reader & Typesetting Simulator
            </p>
          </div>
        </div>

        {/* Action Widgets */}
        <div className="flex items-center gap-4">
        </div>
      </header>

      {/* Main Working Dashboard split */}
      <main className="flex-1 flex flex-col p-6 overflow-hidden">
        
        {/* CENTER COLUMN: KINDLE-STYLE CORE WORKSPACE */}
        <section className="flex-1 flex flex-col gap-5 max-w-7xl mx-auto w-full">
          <div className="border rounded-2xl p-6 flex-1 flex flex-col bg-[#121212] border-[#2C2C2E] text-[#E0E0E0] relative transition-colors duration-300">
            
            {/* DIRECT CONTENT ROOT */}
            <div className="flex-1 flex flex-col justify-between overflow-hidden relative">
              
              {/* SCREEN A: INPUT SETUP SCREEN */}
              <div className="flex-1 flex flex-col overflow-y-auto">
                {/* Title */}
                <div className="flex items-center justify-between py-3 border-b border-[#2C2C2E] mb-4">
                  <div className="flex items-center gap-2">
                    <BookMarked className="w-4 h-4 text-[#A1A1AA]" />
                    <h3 className="font-semibold text-xs uppercase tracking-wider text-[#A1A1AA]">Compose Book Setup</h3>
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-between py-2 gap-4">
                  {/* Upload File and Plaintext input side-by-side on desktop */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    
                    {/* Left: Drag and Drop & File Upload */}
                    <div className="flex flex-col gap-2">
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8E93]">
                        Option 1: Upload Book File
                      </label>
                      <div 
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center gap-3.5 transition-all text-center h-[260px] relative ${
                          isDragging 
                            ? "border-amber-500 bg-amber-500/10 text-amber-300 animate-pulse" 
                            : "border-[#2C2C2E] bg-[#161616]/40 text-stone-400 hover:border-stone-600 hover:bg-[#1C1C1E]/60 cursor-pointer"
                        }`}
                      >
                        <input 
                          type="file" 
                          accept=".txt,.pdf"
                          className="hidden" 
                          id="file-upload-setup"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleFileChange(f);
                          }}
                        />
                        <label htmlFor="file-upload-setup" className="cursor-pointer flex flex-col items-center gap-3">
                          <div className="p-3 bg-zinc-900 rounded-full border border-zinc-800">
                            <Upload className="w-6 h-6 text-indigo-400 animate-bounce" />
                          </div>
                          <div>
                            <p className="font-bold text-xs uppercase tracking-wider text-[#F2F2F7]">Drag &amp; Drop Page</p>
                            <p className="text-[10px] text-zinc-500 mt-1.5 max-w-[200px] leading-relaxed mx-auto">
                              Drop your text-only PDF or plain .txt here to paginate instantly
                            </p>
                          </div>
                        </label>

                        {isParsingFile && (
                          <div className="absolute inset-0 bg-black/95 rounded-xl flex flex-col items-center justify-center gap-2 p-4 text-center z-10 animate-fade-in">
                            <div className="w-7 h-7 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-[10px] uppercase font-bold tracking-widest text-[#F2F2F7]">Extracting text</p>
                            <p className="text-[9px] text-[#A1A1AA] truncate max-w-full font-mono">{parseProgress}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right: Plaintext Input Area */}
                    <div className="flex flex-col gap-2">
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8E93]">
                        Option 2: Paste Manuscript Text
                      </label>
                      <textarea
                        value={inputText}
                        onChange={(e) => {
                          setInputText(e.target.value);
                          setCurrentPage(0);
                        }}
                        className="w-full h-[260px] p-3 text-xs rounded-xl border focus:ring-1 focus:outline-none transition-all bg-[#161616]/60 border-[#2C2C2E] text-white focus:ring-[#A1A1AA] text-stone-300 resize-none"
                        placeholder="Type or paste chapters here..."
                      ></textarea>
                    </div>

                  </div>

                  {/* Presets and Info diagnostics */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                    
                    {/* Presets Grid */}
                    <div className="p-4 border border-[#2C2C2E] bg-[#161616]/40 rounded-xl">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#8E8E93] mb-2.5">Preset Classics for Simulation:</p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <button 
                          type="button"
                          onClick={() => loadPreset("alice")}
                          className={`p-2.5 rounded-lg text-left border text-[10px] uppercase font-bold transition-all ${
                            inputText === SAMPLERS.alice.excerpt 
                              ? "bg-zinc-800 border-zinc-550 text-white shadow-sm" 
                              : "bg-[#1C1C1E]/20 border-[#2C2C2E] text-[#A1A1AA] hover:border-stone-700 hover:text-[#EAEAEA]"
                          }`}
                        >
                          Alice in Wonderland
                        </button>
                        <button 
                          type="button"
                          onClick={() => loadPreset("gatsby")}
                          className={`p-2.5 rounded-lg text-left border text-[10px] uppercase font-bold transition-all ${
                            inputText === SAMPLERS.gatsby.excerpt 
                              ? "bg-zinc-800 border-zinc-550 text-white shadow-sm" 
                              : "bg-[#1C1C1E]/20 border-[#2C2C2E] text-[#A1A1AA] hover:border-stone-700 hover:text-[#EAEAEA]"
                          }`}
                        >
                          The Great Gatsby
                        </button>
                        <button 
                          type="button"
                          onClick={() => loadPreset("odyssey")}
                          className={`p-2.5 rounded-lg text-left border text-[10px] uppercase font-bold transition-all ${
                            inputText === SAMPLERS.odyssey.excerpt 
                              ? "bg-zinc-800 border-zinc-550 text-white shadow-sm" 
                              : "bg-[#1C1C1E]/20 border-[#2C2C2E] text-[#A1A1AA] hover:border-stone-700 hover:text-[#EAEAEA]"
                          }`}
                        >
                          The Odyssey
                        </button>
                      </div>
                    </div>

                    {/* Diagnostics Info Panel */}
                    <div className="p-4 border border-[#2C2C2E]/70 bg-[#2C2C2E]/20 rounded-xl flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="font-mono text-[8px] uppercase tracking-wider text-[#A1A1AA] font-bold mb-1">
                          Engine Diagnostics
                        </div>
                        <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400">
                          <span>Manuscript Character count:</span>
                          <span className="font-semibold text-stone-200">{totalCharacters}</span>
                        </div>
                        <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400">
                          <span>Pagination Target:</span>
                          <span className="font-semibold text-stone-200">{targetChars} / page</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center border-t border-[#2C2C2E] pt-2 mt-2">
                        <span className="text-[#A1A1AA] font-bold uppercase text-[9px] tracking-widest">PAGINATED TOTAL:</span>
                        <span className="font-bold underline text-white font-mono text-xs">{pages.length} PAGES</span>
                      </div>
                    </div>

                  </div>

                  <button
                    onClick={() => {
                      if (inputText.trim()) setIsReaderActive(true);
                    }}
                    disabled={!inputText.trim() || isParsingFile}
                    className="w-full mt-4 py-3 px-4 rounded-xl font-bold text-xs tracking-widest uppercase text-white bg-[#2C2C2E] hover:bg-[#48484A] active:scale-[0.98] disabled:opacity-40 transition border border-[#48484A] shadow flex items-center justify-center gap-1.5"
                  >
                    <span>Format &amp; Read Book</span>
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  </button>
                </div>
              </div>

            </div>

            {/* Layout diagnostic parameters */}
            <div className="w-full grid grid-cols-3 mt-4 pt-3 border-t text-[10px] text-[#8E8E93] gap-x-4 border-[#2C2C2E]">
              <div>
                <span className="block uppercase tracking-wider text-[#8E8E93]/70">Font Family:</span>
                <span className="font-mono text-[11px] font-bold uppercase">{fontFamily}</span>
              </div>
              <div className="text-center">
                <span className="block uppercase tracking-wider text-[#8E8E93]/70">Formatting:</span>
                <span className="font-mono text-[11px] font-bold uppercase">{isContinuous ? "Continuous" : "Original"}</span>
              </div>
              <div className="text-right">
                <span className="block uppercase tracking-wider text-[#8E8E93]/70">Words Per Page (Est):</span>
                <span className="font-mono text-[#D1D1D6] text-[11px] font-bold">
                  ~{Math.round(totalWords / (pages.length || 1))}
                </span>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Footer statistics branding */}
      <footer className="border-t border-[#2C2C2E] bg-[#121212] px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#8E8E93] uppercase tracking-widest font-bold">
        <div>
          <span>Book Reader Pro — Clean Minimalism</span>
        </div>
        <div className="flex gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A1A1AA]"></span>
            State Integration
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8E8E93]"></span>
            Dynamic Pagination List
          </span>
        </div>
      </footer>
    </div>
  );
}
